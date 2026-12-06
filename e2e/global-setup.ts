import { seedContentUrls } from './tests/helpers';

// lms cachea GET /courses/:id en Redis: si una spec abre el curso antes de sembrar content_url, la caché
// queda sin URL y el visor no muestra «Abrir documento». Se siembra una vez antes de toda la suite.
export default async function globalSetup() {
  await seedContentUrls();
}
