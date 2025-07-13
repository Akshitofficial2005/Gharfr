# Full Deployment Script - Updated Backend & Frontend

echo "🚀 Starting Full Deployment..."

# Navigate to project root
cd "c:\Users\joost\Desktop\Ghar\New folder (2)"

# Remove sensitive files from git tracking
echo "🔒 Removing sensitive files from git..."
git rm --cached backend/.env 2>$null
git rm --cached frontend/.env 2>$null

# Stage all changes in backend
echo "📦 Staging backend changes..."
cd backend
git add server-no-db.js
git add server-production.js
git add .gitignore
git commit -m "🔧 BACKEND UPDATE: Added /auth/me endpoint, fixed CORS, improved JWT handling"

# Stage all changes in frontend  
echo "📦 Staging frontend changes..."
cd ../frontend
git add public/session-fix.html
git add public/simple-test.html
git add public/token-test.html
git add public/cors-fix-test.html
git add .gitignore
git commit -m "🔧 FRONTEND UPDATE: Added debug tools and session fix utilities"

# Update main repository
echo "📦 Updating main repository..."
cd ..
git add backend
git add frontend
git add .gitignore
git add CORS_DEPLOYMENT_TRIGGER.md
git add REDEPLOY_TRIGGER.md

# Create comprehensive commit
git commit -m "🚀 FULL DEPLOYMENT: 
✅ Backend: Fixed 401 errors with /auth/me endpoint
✅ Backend: Updated CORS for production domain
✅ Frontend: Added session management tools
✅ Security: Removed sensitive .env files
✅ Status: Ready for production deployment"

echo "📤 Pushing to GitHub..."
git push origin main --force-with-lease

echo "✅ Deployment complete!"
echo "🌐 Vercel will auto-deploy frontend"
echo "🖥️ Render will auto-deploy backend"
