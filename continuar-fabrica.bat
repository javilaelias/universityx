@echo off
REM continuar-fabrica.bat -- continua el trabajo headless de JuvinFactory sobre este proyecto.
REM Resumible: si se corta (limite de cuota, cierre de PC), solo vuelve a correr este archivo.
powershell -NoProfile -ExecutionPolicy Bypass -File "D:\JuvinFactory\run-rollout.ps1" -Proyecto "UniversidadX"
echo.
echo ===== Termino. Revisa el RESULTADO de arriba (COMPLETA / COMPLETA_CON_PENDIENTES / BLOCKED) y PENDIENTES-USUARIO.md. =====
pause
