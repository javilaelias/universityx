import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../../db/postgres', () => ({ query: vi.fn(), pool: { query: vi.fn() } }));
vi.mock('../../modules/notification/queues', () => ({ notificationQueue: { add: vi.fn() } }));

import { query } from '../../db/postgres';
import { notificationQueue } from '../../modules/notification/queues';
import { notifyEnrollment } from '../../modules/notification/notify';
import { buildTemplate } from '../../modules/notification/templates/email.templates';
import { createMailTransport } from '../../modules/notification/mail/transport';

const q   = vi.mocked(query);
const add = vi.mocked(notificationQueue.add);
const row = (language: string | null) =>
  ({ rows: [{ email: 'ana@example.com', full_name: 'Ana', language, title: 'SQL' }] }) as any;

beforeEach(() => vi.resetAllMocks());

describe('notifyEnrollment', () => {
  it.each([
    ['en',    'Welcome to "SQL"!'],
    ['en-US', 'Welcome to "SQL"!'],
    ['es',    '¡Bienvenido al curso "SQL"!'],
    [null,    '¡Bienvenido al curso "SQL"!'],
  ])('language=%s → correo por el transporte de prueba', async (language, subject) => {
    q.mockResolvedValueOnce(row(language));
    await notifyEnrollment('u1', 'c1');

    const job = add.mock.calls[0][1];
    expect(job).toMatchObject({ event: 'enrollment.confirmed', userId: 'u1', email: 'ana@example.com' });

    const transport = createMailTransport({ SMTP_HOST: 'console', SMTP_PORT: '587', SMTP_USER: '', SMTP_PASS: '' });
    const tpl  = buildTemplate(job.event, job.data, job.locale);
    const info = await transport.sendMail({ from: 'x@example.com', to: job.email, subject: tpl.subject, html: tpl.html });
    const mail = JSON.parse((info as unknown as { message: string }).message);
    expect(mail.subject).toBe(subject);
    expect(mail.to[0].address).toBe('ana@example.com');
  });

  it('no rechaza si falla la BD o la cola', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    q.mockRejectedValueOnce(new Error('db'));
    await expect(notifyEnrollment('u1', 'c1')).resolves.toBeUndefined();
    q.mockResolvedValueOnce(row('es'));
    add.mockRejectedValueOnce(new Error('redis'));
    await expect(notifyEnrollment('u1', 'c1')).resolves.toBeUndefined();
  });
});
