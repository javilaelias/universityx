import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';

vi.mock('../../db/postgres', () => ({ pool: { query: vi.fn() } }));

const queue = vi.hoisted(() => ({ add: vi.fn() }));
vi.mock('../../modules/notification/queues', () => ({ notificationQueue: queue }));

vi.mock('../../modules/helpdesk/repositories/ticket.repository', () => ({
  ticketRepo: {
    findByUser:   vi.fn(),
    findAll:      vi.fn(),
    findById:     vi.fn(),
    findMessages: vi.fn(),
    create:       vi.fn(),
    addMessage:   vi.fn(),
    updateStatus: vi.fn(),
  },
}));

import { app } from '../../app';
import { ticketRepo } from '../../modules/helpdesk/repositories/ticket.repository';

const JWT_SECRET = 'test-jwt-secret-that-is-long-enough-here-ok';
const USER_ID    = '00000000-0000-0000-0000-000000000002';
const TICKET_ID  = '00000000-0000-0000-0000-000000000010';

const repo = vi.mocked(ticketRepo);

function token(role = 'student', sub = USER_ID) {
  return `Bearer ${jwt.sign({ sub, role, email: 'alumno@example.com' }, JWT_SECRET, { expiresIn: '1h' })}`;
}

const sampleTicket = {
  id: TICKET_ID, user_id: USER_ID, category: 'technical', subject: 'No carga el video',
  description: 'El video del módulo 1 no carga', status: 'open', priority: 'medium',
  assigned_to: null, resolved_at: null, created_at: new Date(), updated_at: new Date(),
  user_name: 'Alumno', user_email: 'alumno@example.com',
};

beforeEach(() => {
  vi.clearAllMocks();
  queue.add.mockResolvedValue(undefined);
});

describe('GET /health', () => {
  it('responde ok sin token', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.service).toBe('lms-service');
  });
});

describe('auth', () => {
  it('401 sin token', async () => {
    const res = await request(app).get('/api/tickets');
    expect(res.status).toBe(401);
  });

  it('401 con token firmado con otro secreto', async () => {
    const bad = jwt.sign({ sub: USER_ID, role: 'student' }, 'otro-secreto-cualquiera-de-prueba');
    const res = await request(app).get('/api/tickets').set('Authorization', `Bearer ${bad}`);
    expect(res.status).toBe(401);
  });
});

describe('GET /api/tickets', () => {
  it('lista los tickets del usuario con paginación', async () => {
    repo.findByUser.mockResolvedValue({ tickets: [sampleTicket], total: 1 } as never);
    const res = await request(app).get('/api/tickets?page=1&limit=10').set('Authorization', token());
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(1);
    expect(res.body.totalPages).toBe(1);
    expect(repo.findByUser).toHaveBeenCalledWith(USER_ID, 1, 10);
  });
});

describe('POST /api/tickets', () => {
  it('crea un ticket válido (201) y encola la notificación', async () => {
    repo.create.mockResolvedValue(sampleTicket as never);
    const res = await request(app).post('/api/tickets').set('Authorization', token()).send({
      category: 'technical', subject: 'No carga el video', description: 'El video del módulo 1 no carga',
    });
    expect(res.status).toBe(201);
    expect(res.body.ticket.id).toBe(TICKET_ID);
    expect(repo.create).toHaveBeenCalledWith(expect.objectContaining({ userId: USER_ID, category: 'technical' }));
    expect(queue.add).toHaveBeenCalledWith('send', expect.objectContaining({
      event: 'ticket.created', userId: USER_ID, email: 'alumno@example.com', locale: 'es',
    }), {});
  });

  it('400 con datos inválidos', async () => {
    const res = await request(app).post('/api/tickets').set('Authorization', token()).send({ category: 'otra' });
    expect(res.status).toBe(400);
    expect(repo.create).not.toHaveBeenCalled();
  });
});

describe('GET /api/tickets/:id', () => {
  it('400 con id que no es UUID', async () => {
    const res = await request(app).get('/api/tickets/abc').set('Authorization', token());
    expect(res.status).toBe(400);
  });

  it('404 si el ticket no es del usuario', async () => {
    repo.findById.mockResolvedValue(null as never);
    const res = await request(app).get(`/api/tickets/${TICKET_ID}`).set('Authorization', token());
    expect(res.status).toBe(404);
    expect(repo.findById).toHaveBeenCalledWith(TICKET_ID, USER_ID, false);
  });

  it('500 genérico si la BD falla (no tumba el proceso)', async () => {
    repo.findById.mockRejectedValue(new Error('db down'));
    const res = await request(app).get(`/api/tickets/${TICKET_ID}`).set('Authorization', token());
    expect(res.status).toBe(500);
    expect(res.body.message).toBe('Error interno');
  });
});

describe('staff', () => {
  it('GET /queue: 403 para alumno', async () => {
    const res = await request(app).get('/api/tickets/queue').set('Authorization', token('student'));
    expect(res.status).toBe(403);
  });

  it('GET /queue: 200 para soporte', async () => {
    repo.findAll.mockResolvedValue({ tickets: [], total: 0 } as never);
    const res = await request(app).get('/api/tickets/queue?status=open').set('Authorization', token('support'));
    expect(res.status).toBe(200);
    expect(repo.findAll).toHaveBeenCalledWith('open', 1, 20);
  });

  it('PUT /:id/status: 403 para alumno', async () => {
    const res = await request(app).put(`/api/tickets/${TICKET_ID}/status`)
      .set('Authorization', token('student')).send({ status: 'resolved' });
    expect(res.status).toBe(403);
    expect(repo.updateStatus).not.toHaveBeenCalled();
  });

  it('PUT /:id/status: 200 para admin', async () => {
    repo.updateStatus.mockResolvedValue({ ...sampleTicket, status: 'resolved' } as never);
    const res = await request(app).put(`/api/tickets/${TICKET_ID}/status`)
      .set('Authorization', token('admin')).send({ status: 'resolved' });
    expect(res.status).toBe(200);
    expect(res.body.ticket.status).toBe('resolved');
  });
});

describe('POST /api/tickets/:id/messages', () => {
  it('un alumno no puede crear notas internas', async () => {
    repo.findById.mockResolvedValue(sampleTicket as never);
    repo.addMessage.mockResolvedValue({ id: 'm1' } as never);
    const res = await request(app).post(`/api/tickets/${TICKET_ID}/messages`)
      .set('Authorization', token()).send({ body: 'hola', isInternal: true });
    expect(res.status).toBe(201);
    expect(repo.addMessage).toHaveBeenCalledWith(expect.objectContaining({ isInternal: false }));
  });
});
