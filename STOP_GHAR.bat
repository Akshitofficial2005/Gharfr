@echo off
title GHAR - Stop All Services
color 0C

echo ========================================
echo    GHAR - Stopping All Services
echo ========================================
echo.

echo Stopping Node.js processes...
taskkill /f /im node.exe >nul 2>&1

echo Stopping MongoDB...
taskkill /f /im mongod.exe >nul 2>&1

echo Stopping Chrome/Browser processes for localhost...
taskkill /f /im chrome.exe /fi "WINDOWTITLE eq localhost*" >nul 2>&1

echo.
echo ========================================
echo    All GHAR services stopped!
echo ========================================
echo.
echo Press any key to close...
pause >nul