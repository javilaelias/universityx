Riesgo: mecánico — patrón BFF y componentes ya usados en la web, sin contrato de API nuevo; concilio 2 hecho en este cambio.

# Visor de contenido y "Marcar como visto"

Alcance: solo el ítem 1 de la cola v1.1. Página de curso (`web/src/app/(app)/courses/[id]/page.tsx`).

- Cada ítem no-quiz (matriculado) se abre en un visor según `type`: `video` → HLS (hls.js, Apache-2.0; Safari usa HLS nativo),
  `document` → enlace a `content_url`; cualquier enlace externo http/https → pestaña nueva con `rel="noopener noreferrer"`.
  Esquemas distintos de http/https (javascript:, data:) no se renderizan como enlace.
- Botón "Marcar como visto" (y fin de video) → `POST /api/progress` (BFF existente) con `completed: true`.
- Barra de avance: nuevo BFF `GET /api/courses/[id]/progress` → `GET /courses/:id/progress` de lms-service (existente).
  Al 100 % aparece el aviso con enlace al perfil, donde ya se reclama el certificado.
- i18n ES/EN (claves nuevas en `lib/i18n.ts`) y tokens de tema ya existentes.
- Reutilización: progreso de lms-service, `content_url` del instructor, HLS de media-service. Sin redirección del lado servidor
  (no hay `/security-review`). Veredicto de integración: módulo de la web existente.
- Sin cambios de API de lms-service.
