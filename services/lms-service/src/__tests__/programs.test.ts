import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';

vi.mock('../db/postgres', () => ({
  pool:            { query: vi.fn() },
  query:           vi.fn(),
  connectPostgres: vi.fn().mockResolvedValue(undefined),
  withTransaction: vi.fn(),
}));

vi.mock('../db/redis', () => ({
  connectRedis:    vi.fn().mockResolvedValue(undefined),
  cacheGet:        vi.fn().mockResolvedValue(null),
  cacheSet:        vi.fn().mockResolvedValue(undefined),
  cacheInvalidate: vi.fn().mockResolvedValue(undefined),
}));

import { app } from '../app';
import { query } from '../db/postgres';
import { cacheGet } from '../db/redis';

const mockQuery = vi.mocked(query);
const rows = (r: unknown[]) => ({ rows: r, rowCount: r.length } as any);

const IAE = {
  id: 'p-1', slug: 'ia-empresa', name: 'Ingeniería de IA para la Empresa', description: 'd',
  certificate_title: 'Certificado de Programa en IA', terms: 3, total_credits: 11,
};
const C_PUB  = '00000000-0000-0000-0000-0000000000a1';
const C_REV  = '00000000-0000-0000-0000-0000000000a2';
const C_SOON = '00000000-0000-0000-0000-0000000000a3';
const malla = [
  { term: 1, position: 1, credits: 4, area: 'general',   course_id: C_PUB,  title: 'Matemática Básica', is_published: true,  has_modules: true },
  { term: 1, position: 2, credits: 3, area: 'general',   course_id: C_REV,  title: 'Comunicación',      is_published: false, has_modules: true },
  { term: 3, position: 1, credits: 4, area: 'specialty', course_id: C_SOON, title: 'Fundamentos de IA', is_published: false, has_modules: false },
];

describe('GET /api/programs', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('lista solo carreras publicadas (filtro en la consulta) con total_credits', async () => {
    mockQuery.mockResolvedValueOnce(rows([IAE]));
    const res = await request(app).get('/api/programs');
    expect(res.status).toBe(200);
    expect(res.body.programs).toEqual([IAE]);
    expect(String(mockQuery.mock.calls[0][0])).toMatch(/p\.is_published = true/);
  });

  it('sirve desde caché sin consultar la BD', async () => {
    vi.mocked(cacheGet).mockResolvedValueOnce({ programs: [IAE] });
    const res = await request(app).get('/api/programs');
    expect(res.status).toBe(200);
    expect(mockQuery).not.toHaveBeenCalled();
  });
});

describe('GET /api/programs/:slug', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('devuelve la malla agrupada por ciclo, con ciclos vacíos incluidos', async () => {
    mockQuery.mockResolvedValueOnce(rows([IAE])).mockResolvedValueOnce(rows(malla));
    const res = await request(app).get('/api/programs/ia-empresa');
    expect(res.status).toBe(200);
    expect(res.body.slug).toBe('ia-empresa');
    expect(res.body.term_count).toBe(3);
    expect(res.body.terms.map((t: any) => t.term)).toEqual([1, 2, 3]);
    expect(res.body.terms[0].courses.map((c: any) => c.title)).toEqual(['Matemática Básica', 'Comunicación']);
    expect(res.body.terms[1].courses).toEqual([]);
    expect(String(mockQuery.mock.calls[0][0])).toMatch(/p\.is_published = true/);
  });

  it('estados: available con id; in_review y coming_soon sin id', async () => {
    mockQuery.mockResolvedValueOnce(rows([IAE])).mockResolvedValueOnce(rows(malla));
    const res = await request(app).get('/api/programs/ia-empresa');
    const [pub, rev] = res.body.terms[0].courses;
    const [soon] = res.body.terms[2].courses;
    expect(pub).toEqual({ title: 'Matemática Básica', credits: 4, area: 'general', status: 'available', id: C_PUB });
    expect(rev.status).toBe('in_review');
    expect(rev).not.toHaveProperty('id');
    expect(soon.status).toBe('coming_soon');
    expect(soon).not.toHaveProperty('id');
    expect(JSON.stringify(res.body)).not.toContain(C_REV);
    expect(JSON.stringify(res.body)).not.toContain(C_SOON);
  });

  it('404 si la carrera no existe o no está publicada', async () => {
    mockQuery.mockResolvedValueOnce(rows([]));
    const res = await request(app).get('/api/programs/borrador');
    expect(res.status).toBe(404);
    expect(mockQuery).toHaveBeenCalledTimes(1);
  });

  it('404 sin consultar si el slug no es válido', async () => {
    const res = await request(app).get('/api/programs/Bad*Slug');
    expect(res.status).toBe(404);
    expect(mockQuery).not.toHaveBeenCalled();
    expect(cacheGet).not.toHaveBeenCalled();
  });
});

describe('GET /api/courses/:id con body_markdown', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('incluye body_markdown en los ítems de contenido', async () => {
    mockQuery
      .mockResolvedValueOnce(rows([{ id: C_PUB, title: 'Matemática Básica', is_published: true }])) // curso
      .mockResolvedValueOnce(rows([{ id: 'm-1', course_id: C_PUB, title: 'Semana 1', position: 1 }])) // módulos
      .mockResolvedValueOnce(rows([{ id: 'i-1', module_id: 'm-1', type: 'document', title: 'Sílabo', position: 1, body_markdown: '# Sílabo' }]));
    const res = await request(app).get(`/api/courses/${C_PUB}`);
    expect(res.status).toBe(200);
    expect(res.body.modules[0].content_items[0].body_markdown).toBe('# Sílabo');
  });
});
