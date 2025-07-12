@echo off
title GHAR - First Time Setup
color 0B

echo ========================================
echo    GHAR - First Time Setup
echo    Installing Dependencies...
echo ========================================
echo.

REM Backend Setup
echo [1/4] Setting up Backend...
cd /d "%~dp0backend"
call npm install
if errorlevel 1 (
    echo ERROR: Backend setup failed!
    pause
    exit /b 1
)

REM Frontend Setup
echo [2/4] Setting up Frontend...
cd /d "%~dp0frontend"
call npm install
if errorlevel 1 (
    echo ERROR: Frontend setup failed!
    pause
    exit /b 1
)

REM Database Seeding
echo [3/4] Seeding Database with Real Data...
cd /d "%~dp0backend"
call npm run seed
if errorlevel 1 (
    echo WARNING: Database seeding failed, continuing...
)

echo [4/4] Setup Complete!
echo.
echo ========================================
echo    GHAR Setup Completed Successfully!
echo    
echo    Next Steps:
echo    1. Double-click START_GHAR.bat to run
echo    2. Open http://localhost:3000
echo    3. Login: admin@gharapp.com / admin123
echo ========================================
echo.
echo Press any key to continue...
pause >nul