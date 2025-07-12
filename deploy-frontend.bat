@echo off
echo Deploying Ghar Frontend to Vercel...

cd frontend

echo Installing Vercel CLI...
npm install -g vercel

echo Building production version...
npm run build

echo Deploying to Vercel...
vercel --prod

echo Frontend deployed successfully!
echo Visit your app at the URL shown above

pause