## ADDED Requirements

### Requirement: Pantallas del flujo del estudiante sin violaciones WCAG 2.2 AA graves
Login, registro, quiz, visor del curso y `/verify` SHALL pasar axe-core (WCAG 2.0/2.1/2.2 A y AA) sin violaciones
`serious` ni `critical`, en tema claro y oscuro, comprobado por el E2E `accesibilidad.spec.ts`.

#### Scenario: auditoría automática
- **WHEN** se corre `npx playwright test accesibilidad` contra la pila
- **THEN** ninguna de las cinco pantallas reporta violaciones `serious`/`critical`

### Requirement: Autenticación accesible (WCAG 3.3.8)
Los campos de contraseña de login y registro SHALL aceptar pegar y declarar `autocomplete` (`current-password` /
`new-password`), y el correo `autocomplete="email"`.

#### Scenario: pegar la contraseña
- **WHEN** el usuario pega su contraseña en el login
- **THEN** el campo conserva el valor pegado

### Requirement: Foco visible y no oculto (WCAG 2.4.7 / 2.4.11)
Todo control alcanzable con Tab en esas pantallas SHALL mostrar foco visible y no quedar tapado por el Navbar fijo.

#### Scenario: opción del quiz con teclado
- **WHEN** el estudiante navega con Tab hasta una opción del quiz
- **THEN** la opción muestra un anillo de foco y queda debajo del Navbar
