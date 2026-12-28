import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { join } from 'path';
import { env } from './config/env';
import { router } from './routes/media.routes';
import { errorHandler } from './middleware/error.middleware';

export const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: env.ALLOWED_ORIGINS.split(',').map((o) => o.trim()),
}));
app.set('trust proxy', 1);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'media-service', ts: new Date().toISOString() });
});

app.use('/api/media', router);

// Archivos HLS servidos directamente al navegador/Android (URL pública en content_url)
app.use('/media/hls', express.static(join(env.MEDIA_STORAGE_PATH, 'hls'), {
  setHeaders(res, path) {
    if (path.endsWith('.m3u8')) res.setHeader('Content-Type', 'application/vnd.apple.mpegurl');
    else if (path.endsWith('.ts')) res.setHeader('Content-Type', 'video/mp2t');
  },
}));

// Figuras de clase (importador de cursoapp): solo <hash>.svg, servidas como imagen con CSP propia.
// La lista blanca SVG se aplica antes de copiarlas; la CSP impide scripts aunque alguien abra el SVG directo.
const FIGURE_CSP = "default-src 'none'; style-src 'unsafe-inline'";
app.use('/media/figures', (req, res, next) => {
  if (!/^\/[a-f0-9]{16}\.svg$/.test(req.path) || !['GET', 'HEAD'].includes(req.method)) {
    return res.status(404).json({ message: 'Not found' });
  }
  next();
}, express.static(join(env.MEDIA_STORAGE_PATH, 'figures'), {
  index: false,
  dotfiles: 'deny',
  fallthrough: true,
  setHeaders(res) {
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Content-Security-Policy', FIGURE_CSP);
    res.setHeader('X-Content-Type-Options', 'nosniff');
  },
}));

app.use((_req, res) => res.status(404).json({ message: 'Not found' }));
app.use(errorHandler);
