import { test, expect } from '@playwright/test';
import { dictionaries } from '../../web/src/lib/i18n';

// Sin navegador ni pila: la paridad de claves ES/EN ya la da tsc (Record<keyof typeof es, string>);
// esto solo garantiza que ninguna traducción quede vacía.
test('diccionario i18n: sin valores vacíos en ES ni en EN', () => {
  for (const lang of ['es', 'en'] as const) {
    const vacias = Object.entries(dictionaries[lang])
      .filter(([, v]) => typeof v !== 'string' || v.trim() === '')
      .map(([k]) => k);
    expect(vacias, `claves vacías en ${lang}`).toEqual([]);
  }
});
