@echo off
REM The Freedom Art - Iniciar Backend
REM Este archivo inicia el servidor Node.js en puerto 5000

cd /d "%~dp0"

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║    🚀 THE FREEDOM ART - Iniciando Backend                    ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo 📂 Carpeta: %CD%
echo.
echo Iniciando servidor en puerto 5000...
echo.

npm run server

pause
