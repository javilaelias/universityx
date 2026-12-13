import { vi } from 'vitest';

// Las suites sin BD dan el token por vigente; token-version.test.ts lo des-mockea.
vi.mock('../lib/token-version', () => ({
  // Funciones planas: un vi.resetAllMocks() de la suite no las vacía.
  checkToken:      async () => 'ok',
  clearTokenCache: () => {},
}));
