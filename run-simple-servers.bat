@echo off
echo Starting Simple Ghar Backend Servers...
echo.

cd /d "%~dp0"

echo Starting API server (http://localhost:5001) and WebSocket server (http://localhost:3000)...
node backend\simple-server.js

pause