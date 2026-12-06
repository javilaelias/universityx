## ADDED Requirements

### Requirement: Tema por sistema con toggle que prevalece
Sin preferencia guardada (`ux-theme`), la web SHALL seguir `prefers-color-scheme` (también en el script
anti-parpadeo y ante cambios del sistema); el toggle SHALL guardar la elección y prevalecer tras recargar.

#### Scenario: Sistema oscuro sin preferencia
- **WHEN** el navegador emula `prefers-color-scheme: dark` y no hay `ux-theme`
- **THEN** `<html>` tiene la clase `dark` desde el primer pintado

#### Scenario: Toggle prevalece
- **WHEN** el sistema es oscuro y el usuario elige modo claro y recarga
- **THEN** `<html>` nunca recibe `dark` durante la carga

### Requirement: Movimiento sobrio con reduce-motion
Las transiciones de UI SHALL durar < 300 ms (modal ≤ 500 ms) y, con `prefers-reduced-motion: reduce`, SHALL quedar
sin desplazamiento ni escala.

#### Scenario: Reduce-motion
- **WHEN** se emula `prefers-reduced-motion: reduce`
- **THEN** el modal y los botones no animan transformaciones
