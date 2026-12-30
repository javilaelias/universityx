# Pedido para cursoapp: Claude, clave propia y shorts de contenido importado

Fecha: 2026-12-28. Origen: UniversidadX (carreras piloto). Pegar en una sesión abierta en `D:\MV\cursoapp`.

---

/mantener Pedido desde UniversidadX, en tres partes (cada una con su propia propuesta y concilio):

**1. Proveedor Claude además de Gemini.** Hoy `server.ts` usa una sola clave del servidor
(`GEMINI_API_KEY`, línea ~274) y Ollama local de respaldo (ADR-014). Agregar la API de Anthropic (Claude)
como proveedor elegible, con la misma cadena de respaldo y la misma detección de contenido de plantilla.
Modelo por defecto: el más reciente de Claude que convenga por costo. La clave va por variable de entorno
(comentada en `.env.example`), nunca en el repo.

**2. Clave propia de cada usuario (BYOK).** Que cada persona registrada pueda guardar su propia clave
(Gemini o Anthropic) y que sus generaciones usen esa clave y no la del servidor. Riesgo: seguridad.
Mínimo exigido:
- La clave se cifra en reposo (clave maestra por variable de entorno) y nunca vuelve al navegador:
  la interfaz solo muestra los últimos 4 caracteres y permite reemplazarla o borrarla.
- Nunca aparece en logs, mensajes de error ni respuestas.
- Un botón «probar clave» que hace una llamada mínima y dice si funciona.
- Sin clave propia, se decide por configuración si se usa la del servidor o se pide la propia.
- Hoy el límite de 20 pedidos por minuto es por IP (`rateLimitMiddleware`, `server.ts:142`, antes de la sesión).
  Con clave propia, varias personas tras la misma IP (aula, oficina) se bloquearían entre sí: agregar un límite
  por usuario (por `user_id`, después de validar la sesión) y dejar el de IP solo como protección general.

**3. Shorts desde contenido ya escrito.** UniversidadX escribe y revisa sus clases fuera de cursoapp
(JSON con título, acápites, práctica, evaluación y 20 ideas clave). Hoy `/api/generate-short-script` lee las
conclusiones de la BD de cursoapp (no del body), así que una clase escrita afuera no puede tener short.
Pedido:
- Un endpoint autenticado para importar una clase ya escrita como pilar de un recorrido (sus conclusiones
  incluidas), sin llamar al modelo para regenerarla.
- Que ese pilar pueda generar su short (`generate-short-script` y `short-mp4`) como cualquier otro.
- Un recorrido = un curso: 10 pilares, uno por clase. Cada clase genera **5 shorts**: uno por cada uno de
  sus 4 temas (acápites) y uno de resumen de la clase. Un curso = 10 clases = 50 shorts. Aprobado por el
  dueño del proyecto el 2026-12-30. Opcional: un short de resumen del curso entero a partir de los 10.
- Para el endpoint de importación: la clase llega con sus 4 acápites y su resumen; `generate-short-script`
  debe poder pedirse 5 veces por pilar (uno por tema y uno de resumen), con el tipo de short explícito.

Restricciones: nada de esto toca UniversidadX; el contrato del endpoint de importación se documenta para
que el importador de UniversidadX (CP2) lo use después.
