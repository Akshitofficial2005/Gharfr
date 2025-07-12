@echo off
echo Deploying Ghar Backend to Heroku...

cd backend

echo Setting up git...
git init
git add .
git commit -m "Deploy to production"

echo Creating Heroku app...
heroku create ghar-api-app

echo Setting environment variables...
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-super-secure-jwt-secret-change-this-in-production

echo Deploying to Heroku...
git push heroku main

echo Seeding database...
heroku run npm run seed

echo Backend deployed successfully!
echo API URL: https://ghar-api-app.herokuapp.com/api

pause