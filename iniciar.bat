@echo off
setlocal
cd /d "%~dp0"
title Conselho Fera

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao foi encontrado.
  echo Instale o Node.js 18 ou mais novo e tente novamente.
  pause
  exit /b 1
)

if not exist ".env" (
  copy ".env.example" ".env" >nul
  echo Arquivo .env criado. Sem chaves, o modo Demo local sera usado.
)

rem Antivirus que inspeciona HTTPS instala certificado no Windows, mas o
rem Node usa lista propria. Com --use-system-ca (Node 22.15+) ele passa a
rem confiar tambem nos certificados do Windows, sem desligar a verificacao.
set "NODE_USE_SYSTEM_CA=1"
set "NODE_CA_FLAG="
node --use-system-ca -e "process.exit(0)" >nul 2>nul
if not errorlevel 1 set "NODE_CA_FLAG=--use-system-ca"

echo Iniciando Conselho Fera em http://127.0.0.1:8787
start "" "http://127.0.0.1:8787"
node %NODE_CA_FLAG% server.mjs

echo.
echo Servidor encerrado.
pause
