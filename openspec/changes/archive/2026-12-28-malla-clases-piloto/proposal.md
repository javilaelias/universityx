Riesgo: novedoso — fija el formato de `plan-piloto.json`, dato compartido que leerán el seed (CP4) y el importador (CP2).

# Malla completa con clases y primera clase generada

## Por qué
El usuario pidió (2026-12-27): crear las 3 carreras, sus cursos y sus clases (solo la estructura curricular completa) y
hacer completa, con cursoapp, la primera clase del primer curso de la primera carrera.
El plan aprobado (`carreras-piloto`) tenía cursos sin clases y dejaba que cursoapp inventara el temario de cada curso.

## Qué cambia
1. `infra/seeds/plan-piloto.json`: 3 carreras, cursos y las 10 clases de contenido de cada curso.
2. `docs/10-malla-carreras.md`: la misma malla en formato legible, generada desde el JSON.
3. Clase 1 de Matemática Básica (ciclo 1, común; primera carrera = IA para la Empresa) completa, generada por la API
   de cursoapp local y revisada: `infra/seeds/clases/matematica-basica/clase-01.json` y `.md`.

## Fuera
Migración 014, endpoints, importador, web y carga en la BD (CP1–CP4, siguen en la cola); generar otras clases;
tocar el repo o el `.env` de cursoapp.

## Integración
Módulo de UniversidadX, mismo veredicto que `carreras-piloto`. Subcambio: adelanta el dato de CP4 (tarea 4.1).

Puerta de salida: /code-review high — 7 hallazgos, 7 corregidos, 0 descartados; juvinqa APROBADO (sin UI: no hay flujo de pantalla). Verificación: `node --test infra/seeds/seeds.test.mjs` 6/6 y `node infra/seeds/plan-piloto.mjs` rc 0.
