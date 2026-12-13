import { NextRequest } from 'next/server';
import { proxyAdmin, SERVICES } from '../proxy';

export function GET(req: NextRequest) {
  return proxyAdmin(req, `${SERVICES.auth}/auth/admin/audit`, { query: ['page'] });
}
