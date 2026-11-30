@echo off
title SEGUROSFLY TV - Estacion de Emision Digital 24/7
color 0E
echo ========================================================================
echo   SEGUROSFLY TV - SISTEMA DE EMISION BROADCAST Y CONVERSION QR EN VIVO
echo   Fly Group Corp // +190 Paises // Respaldo Koris & Lloyds of London
echo ========================================================================
echo.
if not exist "node_modules" (
    echo [1/2] Instalando dependencias por primera vez...
    call npm install
)
echo [2/2] Iniciando Master Control y Senal en Vivo en http://localhost:3000 ...
start "" "http://localhost:3000"
call npm run dev
pause
