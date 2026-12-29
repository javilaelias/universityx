# privacidad

## Purpose
Consentimiento de privacidad demostrable en el registro y procedimiento ante brechas (DS 016-2024-JUS).

## Requirements
### Requirement: Consentimiento de privacidad demostrable en el registro
El registro SHALL exigir la aceptación expresa del aviso de privacidad vigente y guardar una constancia con el usuario,
la versión del aviso y la fecha, en la misma operación que crea la cuenta.

#### Scenario: Registro con aceptación
- **WHEN** se envía `POST /auth/register` con datos válidos, `acceptPrivacy: true` y la versión vigente
- **THEN** responde 201 y existe una fila en `privacy_consents` con ese usuario y esa versión

#### Scenario: Registro sin aceptar
- **WHEN** falta `acceptPrivacy` o es `false`
- **THEN** responde 400 y no se crea el usuario

#### Scenario: Versión desactualizada
- **WHEN** `privacyVersion` no es la vigente
- **THEN** responde 400 y no se crea el usuario

#### Scenario: Aviso visible en ES y EN
- **WHEN** alguien abre `/register`
- **THEN** ve el aviso corto con el nombre de la marca y una casilla obligatoria, en el idioma elegido

### Requirement: Procedimiento ante brechas
El proyecto SHALL documentar un procedimiento de brechas con notificación a la ANPD en 48 horas y responsables.

#### Scenario: Procedimiento disponible
- **WHEN** ocurre un incidente
- **THEN** `docs/legal/procedimiento-brechas.md` indica pasos, plazos y responsables
