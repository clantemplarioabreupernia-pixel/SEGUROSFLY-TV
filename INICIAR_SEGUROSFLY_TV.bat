@echo off
title SEGUROSFLY TV - Master Control & Senal Publica 24/7
color 1E
echo ========================================================================
echo   SEGUROSFLY TV - ESTACION DE EMISION DIGITAL & CONVERSION QR EN VIVO
echo   Fly Group Corp // +190 Paises // Koris & Lloyds of London
echo ========================================================================
echo.
if not exist "node_modules" (
    echo [1/3] Instalando dependencias por primera vez...
    call npm install
)
echo [2/3] Abriendo Consola de Control y Master TV Limpio en el navegador...
start "" "http://localhost:3000"
timeout /t 2 /nobreak >nul
start "" "http://localhost:3000/?view=tv"
echo [3/3] Servidor de Emision activo en http://localhost:3000 ...
call npm run dev
pause
