@echo off
echo 🚀 Starting Ghar App Deployment...

REM 1. Backend to Render
echo 📦 Deploying Backend to Render...
echo ✅ Make sure you have:
echo    - GitHub repo connected to Render
echo    - Environment variables set in Render dashboard
echo    - Build command: npm install
echo    - Start command: npm start

REM 2. Frontend to Vercel
echo 🎨 Deploying Frontend to Vercel...
cd frontend

REM Check if Vercel CLI is installed
vercel --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing Vercel CLI...
    npm install -g vercel
)

REM Deploy to Vercel
echo Deploying to Vercel...
vercel --prod

echo ✅ Deployment complete!
echo 🌐 Your apps should be live at:
echo    Backend: https://ghar-02ex.onrender.com
echo    Frontend: https://gharfr.vercel.app

pause
