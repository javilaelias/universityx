export { default } from 'next-auth/middleware';

export const config = {
  matcher: ['/dashboard/:path*', '/courses/:path*', '/programs/:path*', '/profile/:path*', '/tickets/:path*', '/instructor/:path*', '/admin/:path*'],
};
