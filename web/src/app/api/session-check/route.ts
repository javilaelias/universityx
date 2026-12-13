import { NextResponse }     from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions }      from '@/lib/auth';

export const dynamic = 'force-dynamic';

const AUTH = process.env.AUTH_SERVICE_URL ?? 'http://localhost:4001';
const EXPIRY_MARGIN_MS = 30 * 1000;

// ¿El backend dio por revocada la sesión? Un token vencido (o por vencer) también da 401, así que
// no se consulta: lo resuelve la renovación de SessionKeeper. Red caída o 5xx no cierran la sesión.
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken || (session.accessTokenExpires ?? 0) - EXPIRY_MARGIN_MS <= Date.now()) {
    return NextResponse.json({ revoked: false });
  }
  try {
    const res = await fetch(`${AUTH}/auth/session`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
      cache:   'no-store',
    });
    return NextResponse.json({ revoked: res.status === 401 });
  } catch {
    return NextResponse.json({ revoked: false });
  }
}
