@echo off
title GHAR - PG Booking Platform Startup
color 0A

echo ========================================
echo    GHAR - PG Booking Platform
echo    Starting Backend and Frontend...
echo ========================================
echo.

REM Kill existing processes
echo [1/5] Stopping existing processes...
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im mongod.exe >nul 2>&1
timeout /t 2 >nul

REM Start MongoDB
echo [2/5] Starting MongoDB...
start "MongoDB" /min mongod --dbpath "C:\data\db" 2>nul
if errorlevel 1 (
    echo MongoDB not found locally, assuming cloud connection...
)
timeout /t 3 >nul

REM Start Backend
echo [3/5] Starting Backend Server...
cd /d "%~dp0backend"
start "GHAR Backend" cmd /k "echo GHAR Backend Server && npm run dev"
timeout /t 5 >nul

REM Start Frontend
echo [4/5] Starting Frontend Server...
cd /d "%~dp0frontend"
start "GHAR Frontend" cmd /k "echo GHAR Frontend Server && npm start"

echo [5/5] Opening Browser...
timeout /t 10 >nul
start http://localhost:3000

echo.
echo ========================================
echo    GHAR Platform Started Successfully!
echo    Backend:  http://localhost:5001
echo    Frontend: http://localhost:3000
echo    MongoDB:  localhost:27017
echo ========================================
echo.
echo Press any key to close this window...
pause >nul