@echo off
echo Starting Ghar Backend Servers...
echo.

cd /d "%~dp0New folder (2)\backend"

echo Installing dependencies...
call npm install

echo.
echo Starting API server (http://localhost:5001) and WebSocket server (ws://localhost:3000/ws)...
call npm run start-both

pause