import { env } from '../config/env';

export interface CertificateNotice {
  userId:      string;
  email:       string;
  userName:    string;
  language:    string | null;
  courseTitle: string;
  userBadgeId: string;
}

const TIMEOUT_MS = 3000;

// Aviso best-effort: nunca rechaza, así la emisión no depende de lms-service.
export async function notifyCertificateIssued(n: CertificateNotice): Promise<void> {
  if (!env.INTERNAL_SERVICE_TOKEN) {
    console.warn('[credentials] sin INTERNAL_SERVICE_TOKEN: no se avisa el certificado emitido');
    return;
  }
  try {
    const res = await fetch(`${env.NOTIFICATION_SERVICE_URL}/notifications/trigger`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', 'X-Internal-Token': env.INTERNAL_SERVICE_TOKEN },
      body:    JSON.stringify({
        event:  'certificate.issued',
        userId: n.userId,
        email:  n.email,
        data:   {
          userName:       n.userName,
          courseTitle:    n.courseTitle,
          certificateUrl: `${env.WEB_BASE_URL.replace(/\/+$/, '')}/verify/${n.userBadgeId}`,
        },
        locale: n.language?.startsWith('en') ? 'en' : 'es',
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) console.error(`[credentials] aviso de certificado rechazado: HTTP ${res.status}`);
  } catch (err) {
    console.error('[credentials] aviso de certificado no enviado:', (err as Error).message);
  }
}
