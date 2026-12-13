import { query } from '../../db/postgres';
import { notificationQueue } from './queues';

// Correo de matrícula, encolado en proceso. Nunca rechaza: un fallo se registra y la matrícula sigue en pie.
export async function notifyEnrollment(userId: string, courseId: string): Promise<void> {
  try {
    const { rows: [row] } = await query<{ email: string; full_name: string; language: string | null; title: string }>(
      `SELECT u.email, u.full_name, u.language, c.title
       FROM users u, courses c WHERE u.id = $1 AND c.id = $2`,
      [userId, courseId],
    );
    if (!row) return;
    await notificationQueue.add('send', {
      event:  'enrollment.confirmed',
      userId,
      email:  row.email,
      data:   { userName: row.full_name, courseTitle: row.title },
      locale: row.language?.startsWith('en') ? 'en' : 'es',
    });
  } catch (err) {
    console.error('[enrollment] correo de matrícula no encolado:', (err as Error).message);
  }
}
