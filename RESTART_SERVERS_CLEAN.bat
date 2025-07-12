@echo off
echo Clearing browser cache and restarting servers...

REM Kill all Node processes
taskkill /f /im node.exe 2>nul

REM Clear npm cache
npm cache clean --force 2>nul

echo Starting backend server...
cd /d "c:\Users\joost\Desktop\Ghar\New folder (2)\backend"
start "Backend Server" cmd /k "node server-no-db.js"

echo Waiting for backend to start...
timeout /t 3 /nobreak >nul

echo Starting frontend server...
cd /d "c:\Users\joost\Desktop\Ghar\New folder (2)\frontend"
start "Frontend Server" cmd /k "npm start"

echo.
echo Servers are starting...
echo Backend: http://localhost:5001
echo Frontend: http://localhost:3000
echo.
echo IMPORTANT: Clear your browser cache completely!
echo 1. Press Ctrl+Shift+Delete
echo 2. Select "All time" and check "Cached images and files"
echo 3. Clear data
echo 4. Refresh the page
echo.
pause
