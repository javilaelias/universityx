import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const LMS = process.env.LMS_SERVICE_URL ?? 'http://localhost:4002';

// lms-service ya cachea en Redis (`programs:*`) e invalida al importar; acá no se cachea otra vez.
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'No autenticado' }, { status: 401 });

  const res = await fetch(`${LMS}/api/programs`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
    cache:   'no-store',
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
