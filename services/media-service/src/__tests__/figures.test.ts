import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { mkdirSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';

vi.mock('../db/postgres', () => ({ pool: { query: vi.fn() } }));
vi.mock('../queues/transcode.queue', () => ({ transcodeQueue: { add: vi.fn() } }));

import { app } from '../app';

// MEDIA_STORAGE_PATH = ./.test-media (vitest.config.ts)
const dir = join(process.env.MEDIA_STORAGE_PATH as string, 'figures');
const NAME = '0123456789abcdef.svg';
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><title>t</title></svg>';

beforeAll(() => {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, NAME), SVG);
  writeFileSync(join(dir, 'notas.txt'), 'x');
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('GET /media/figures/:file', () => {
  it('sirve el SVG como imagen con CSP restrictiva y nosniff', async () => {
    const res = await request(app).get(`/media/figures/${NAME}`);
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/^image\/svg\+xml/);
    expect(res.headers['content-security-policy']).toBe("default-src 'none'; style-src 'unsafe-inline'");
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.body.toString()).toBe(SVG);
  });

  it.each([
    'notas.txt', 'sub/0123456789abcdef.svg', '..%2f..%2fpackage.json', '%2e%2e%2f0123456789abcdef.svg', '0123456789ABCDEF.svg', '', 'abc.svg',
  ])('rechaza un nombre fuera del patrón: %s', async (name) => {
    const res = await request(app).get(`/media/figures/${name}`);
    expect(res.status).toBe(404);
  });

  it('404 si el hash no existe', async () => {
    const res = await request(app).get('/media/figures/ffffffffffffffff.svg');
    expect(res.status).toBe(404);
  });

  it('no acepta escritura', async () => {
    const res = await request(app).post(`/media/figures/${NAME}`);
    expect(res.status).toBe(404);
  });
});
