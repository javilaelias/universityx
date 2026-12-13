import { Response }              from 'express';
import { z }                     from 'zod';
import { pool }                  from '../db/postgres';
import { buildOpenBadge }        from '../lib/openbadges';
import { streamCertificatePDF }  from '../lib/certificate-pdf';
import { env }                   from '../config/env';
import { notifyCertificateIssued } from '../lib/notify';
import type { AuthRequest }      from '../middleware/auth';

// userId solo lo indica un admin (por defecto, el del token); sin courseId se emiten todas las
// matrículas al 100 % que aún no tienen credencial ("Reclamar" del perfil).
const issueSchema = z.object({
  userId:   z.string().uuid().optional(),
  courseId: z.string().uuid().optional(),
});

type IssueResult = { status: number; body: Record<string, unknown> };

async function issueOne(userId: string, courseId: string): Promise<IssueResult> {
  // Check enrollment progress
  const { rows: [enrollment] } = await pool.query(
    `SELECT e.progress_pct, u.email, u.full_name, u.language, c.title, c.description
     FROM   enrollments e
     JOIN   users   u ON u.id = e.user_id
     JOIN   courses c ON c.id = e.course_id
     WHERE  e.user_id = $1 AND e.course_id = $2`,
    [userId, courseId],
  );

  if (!enrollment) return { status: 404, body: { message: 'Matrícula no encontrada' } };
  if (Number(enrollment.progress_pct) < 100) {
    return { status: 422, body: { message: `Curso incompleto (${enrollment.progress_pct}%). Se requiere 100%.` } };
  }

  // Check if already issued
  const { rows: [existing] } = await pool.query(
    `SELECT ub.id FROM user_badges ub
     JOIN badges b ON b.id = ub.badge_id
     WHERE ub.user_id = $1 AND b.course_id = $2`,
    [userId, courseId],
  );
  if (existing) return { status: 409, body: { message: 'Credencial ya emitida' } };

  // Ensure a badge row exists for this course
  const { rows: [badge] } = await pool.query(
    `INSERT INTO badges (name, description, course_id, source, criteria)
     VALUES ($1, $2, $3, 'internal', $4)
     ON CONFLICT (course_id) WHERE course_id IS NOT NULL DO NOTHING
     RETURNING id`,
    [
      enrollment.title,
      `Insignia por completar el curso "${enrollment.title}"`,
      courseId,
      JSON.stringify({ narrative: 'Completar todos los módulos con ≥60% en quizzes.' }),
    ],
  );

  const badgeId = badge?.id ?? (await pool.query(
    `SELECT id FROM badges WHERE course_id = $1`, [courseId]
  )).rows[0]?.id;
  if (!badgeId) return { status: 409, body: { message: 'Credencial ya emitida' } };

  // Build the Open Badge 3.0 credential
  const credential = buildOpenBadge({
    userId,
    userEmail:  enrollment.email,
    courseId,
    courseName: enrollment.title,
    courseDesc: enrollment.description,
  });

  // Persist in user_badges. UNIQUE(user_id, badge_id) + el índice único de badges(course_id)
  // (migración 011) hacen que un reclamo simultáneo no inserte: ese pierde con 409.
  const { rows: [userBadge] } = await pool.query(
    `INSERT INTO user_badges (user_id, badge_id, is_public)
     VALUES ($1, $2, true)
     ON CONFLICT (user_id, badge_id) DO NOTHING
     RETURNING id, issued_at`,
    [userId, badgeId],
  );
  if (!userBadge) return { status: 409, body: { message: 'Credencial ya emitida' } };

  // Mark enrollment as certificate issued
  await pool.query(
    `UPDATE enrollments SET certificate_issued = true WHERE user_id = $1 AND course_id = $2`,
    [userId, courseId],
  );

  void notifyCertificateIssued({
    userId,
    email:       enrollment.email,
    userName:    enrollment.full_name,
    language:    enrollment.language,
    courseTitle: enrollment.title,
    userBadgeId: userBadge.id,
  });

  return { status: 201, body: { userBadgeId: userBadge.id, issuedAt: userBadge.issued_at, credential } };
}

// POST /credentials — una matrícula (courseId) o todas las elegibles del usuario
async function issueHandler(req: AuthRequest, res: Response) {
  const parsed = issueSchema.safeParse(req.body ?? {});
  if (!parsed.success) { res.status(400).json({ message: 'Datos inválidos', errors: parsed.error.flatten() }); return; }

  const { courseId } = parsed.data;
  const userId = parsed.data.userId ?? req.userId!;
  if (userId !== req.userId && req.userRole !== 'admin') {
    res.status(403).json({ message: 'Solo un administrador emite credenciales a nombre de otro usuario' });
    return;
  }

  if (courseId) {
    const result = await issueOne(userId, courseId);
    res.status(result.status).json(result.body);
    return;
  }

  const { rows: eligible } = await pool.query(
    `SELECT e.course_id
     FROM   enrollments e
     WHERE  e.user_id = $1 AND e.progress_pct >= 100
       AND  NOT EXISTS (SELECT 1 FROM user_badges ub JOIN badges b ON b.id = ub.badge_id
                        WHERE ub.user_id = e.user_id AND b.course_id = e.course_id)`,
    [userId],
  );

  const issued: Record<string, unknown>[] = [];
  for (const { course_id } of eligible) {
    const result = await issueOne(userId, course_id);
    if (result.status === 201) issued.push(result.body);
  }

  if (issued.length === 0) { res.status(422).json({ message: 'No hay nuevas credenciales disponibles.' }); return; }
  res.status(201).json({ issued });
}

export const credentialCtrl = {

  // POST /credentials (ver issueHandler); Express 4 no captura rechazos de handlers async
  async issue(req: AuthRequest, res: Response) {
    try {
      await issueHandler(req, res);
    } catch (err) {
      console.error('[credentials] issue', err);
      if (!res.headersSent) res.status(500).json({ message: 'No se pudo emitir la credencial' });
    }
  },

  // GET /credentials — list user's credentials
  async list(req: AuthRequest, res: Response) {
    const { rows } = await pool.query(
      `SELECT ub.id, ub.issued_at, ub.is_public,
              b.name, b.description, b.image_url, b.course_id,
              c.title AS course_title
       FROM   user_badges ub
       JOIN   badges  b ON b.id  = ub.badge_id
       LEFT   JOIN courses c ON c.id = b.course_id
       WHERE  ub.user_id = $1
       ORDER  BY ub.issued_at DESC`,
      [req.userId],
    );

    const issuer = process.env.ISSUER_URL ?? 'https://universidadx.com';
    const credentials = rows.map(r => ({
      id:              r.id,
      credentialName:  r.name,
      courseName:      r.course_title ?? r.name,
      issuedAt:        r.issued_at,
      isPublic:        r.is_public,
      openBadgeUrl:    `${issuer}/credentials/${r.id}`,
      verifyUrl:       `${issuer}/api/credentials/${r.id}`,
      badge: {
        name:        r.name,
        description: r.description,
        image:       r.image_url ?? '',
      },
    }));

    res.json({ credentials, total: credentials.length });
  },

  // GET /credentials/:id — public badge verification
  async getById(req: AuthRequest, res: Response) {
    const { rows: [row] } = await pool.query(
      `SELECT ub.id, ub.issued_at, ub.user_id,
              b.name, b.description, b.course_id,
              u.email, u.full_name, c.title AS course_title
       FROM   user_badges ub
       JOIN   badges  b ON b.id  = ub.badge_id
       JOIN   users   u ON u.id  = ub.user_id
       LEFT   JOIN courses c ON c.id = b.course_id
       WHERE  ub.id = $1 AND ub.is_public = true`,
      [req.params.id],
    );

    if (!row) { res.status(404).json({ message: 'Credencial no encontrada' }); return; }

    const credential = buildOpenBadge({
      userId:     row.user_id,
      userEmail:  row.email,
      courseId:   row.course_id,
      courseName: row.course_title ?? row.name,
      courseDesc: row.description,
      issuedAt:   new Date(row.issued_at),
    });

    res.json({ id: row.id, issuedAt: row.issued_at, recipientName: row.full_name, credential });
  },

  // GET /credentials/:id/pdf — stream PDF certificate (public)
  async getPdf(req: AuthRequest, res: Response) {
    try {
      const { rows: [row] } = await pool.query(
        `SELECT ub.id, ub.issued_at,
                b.name, b.course_id,
                u.full_name, c.title AS course_title
         FROM   user_badges ub
         JOIN   badges  b ON b.id  = ub.badge_id
         JOIN   users   u ON u.id  = ub.user_id
         LEFT   JOIN courses c ON c.id = b.course_id
         WHERE  ub.id = $1 AND ub.is_public = true`,
        [req.params.id],
      );

      if (!row) { res.status(404).json({ message: 'Credencial no encontrada' }); return; }

      streamCertificatePDF(res, {
        recipientName: row.full_name,
        courseName:    row.course_title ?? row.name,
        issuerName:    env.ISSUER_NAME,
        issuedAt:      new Date(row.issued_at),
        credentialId:  row.id,
        issuerUrl:     env.ISSUER_URL,
      });
    } catch (err) {
      if (!res.headersSent) {
        res.status(500).json({ message: 'Error generando certificado' });
      }
    }
  },
};
