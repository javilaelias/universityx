import express    from 'express';
import syncRoutes from './routes/sync.routes';

export const app = express();
app.use(express.json({ limit: '1mb' }));

app.use((req, _res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'sync-service' }));
app.use('/sync', syncRoutes);

app.use((_req, res) => res.status(404).json({ message: 'Not found' }));
