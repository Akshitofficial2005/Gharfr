@echo off
echo Checking MongoDB status...
echo.

REM Check if MongoDB process is running
tasklist /fi "imagename eq mongod.exe" 2>nul | find /i "mongod.exe" >nul
if errorlevel 1 (
    echo MongoDB is NOT running
    echo Starting MongoDB...
    start "MongoDB" mongod --dbpath "C:\data\db"
    timeout /t 5 >nul
) else (
    echo MongoDB is already running
)

echo.
echo Testing database connection...
cd /d "%~dp0backend"
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/ghar').then(() => { console.log('✅ MongoDB connected successfully'); process.exit(0); }).catch(err => { console.log('❌ MongoDB connection failed:', err.message); process.exit(1); });"

pause