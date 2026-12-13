import withPWAInit from '@ducanh2912/next-pwa';

const withPWA = withPWAInit({
  dest: 'public',
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: false,
  reloadOnOnline: true,
  // Precachea /offline y la sirve solo cuando falla la red (no usar navigateFallback: la sirve siempre).
  fallbacks: { document: '/offline' },
  // '/' solo redirige: cachearla deja una página en blanco sin red.
  cacheStartUrl: false,
  dynamicStartUrl: false,
  disable: process.env.NODE_ENV === 'development',
  workboxOptions: {
    disableDevLogs: true,
    runtimeCaching: [
      // _next/static assets (hashed filenames — immutable)
      {
        urlPattern: /\/_next\/static\/.*/i,
        handler: 'CacheFirst',
        options: {
          cacheName: 'next-static-assets',
          expiration: { maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      // Cloudinary CDN (thumbnails de cursos)
      {
        urlPattern: /^https:\/\/res\.cloudinary\.com\/.*/i,
        handler: 'CacheFirst',
        options: {
          cacheName: 'cloudinary-images',
          expiration: { maxEntries: 100, maxAgeSeconds: 7 * 24 * 60 * 60 },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      // Sin caché de /api/: son respuestas autenticadas y quedarían para otro usuario del mismo equipo.
      // Páginas de la app — StaleWhileRevalidate
      {
        urlPattern: /^\/(dashboard|courses|profile|tickets|instructor).*/i,
        handler: 'StaleWhileRevalidate',
        options: {
          cacheName: 'pages',
          expiration: { maxEntries: 30, maxAgeSeconds: 24 * 60 * 60 },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      // Resto de navegaciones: siempre red; sin ella, /offline (`options` es obligatorio para el fallback)
      {
        urlPattern: ({ request, url }) =>
          request.mode === 'navigate' && !url.pathname.startsWith('/api/'),
        handler: 'NetworkOnly',
        options: {},
      },
    ],
  },
});

// Headers de seguridad para todas las rutas. La CSP es mínima a propósito (sin script-src):
// Next inyecta scripts inline (y ThemeScript) que una CSP estricta sin nonces rompería.
const securityHeaders = [
  { key: 'X-Content-Type-Options',  value: 'nosniff' },
  { key: 'X-Frame-Options',         value: 'DENY' },
  { key: 'Referrer-Policy',         value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy',      value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
  // Solo tiene efecto servido por https (en http el navegador lo ignora).
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }]
    : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  images: {
    domains: ['localhost', 'res.cloudinary.com'],
  },
};

export default withPWA(nextConfig);
