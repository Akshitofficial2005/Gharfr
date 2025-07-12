@echo off
echo Starting Ghar PG App for Web...
echo.
echo Installing dependencies...
call npm install

echo.
echo Starting Expo development server...
echo The app will open in your browser automatically.
echo.
call npm run web

pause