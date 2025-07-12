@echo off
echo Killing any existing processes on ports...
taskkill /f /im node.exe 2>nul

echo Starting Ghar PG Web App...
timeout /t 2 /nobreak >nul

echo Opening on port 19008...
npx expo start --web --port 19008

pause