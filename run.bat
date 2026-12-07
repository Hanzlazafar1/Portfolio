@echo off
echo ===================================================
echo Starting MERN Portfolio Backend & Frontend
echo ===================================================

start "Backend Server (Port 5000)" cmd /k "cd /d %~dp0server && npm run dev"
start "Frontend Client (Port 5173)" cmd /k "cd /d %~dp0client && npm run dev"

echo Servers launched in separate command windows!

