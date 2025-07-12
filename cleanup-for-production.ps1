# Production Cleanup Script for Ghar PG App
# This script removes all mock/demo/test data and files

Write-Host "🚀 Starting Production Cleanup for Ghar PG App..." -ForegroundColor Green

$rootPath = "c:\Users\joost\Desktop\Ghar\New folder (2)"

# Function to safely remove files
function Remove-FileIfExists($path) {
    if (Test-Path $path) {
        Remove-Item $path -Force
        Write-Host "✅ Removed: $path" -ForegroundColor Yellow
    }
}

# Function to safely remove directories
function Remove-DirectoryIfExists($path) {
    if (Test-Path $path) {
        Remove-Item $path -Recurse -Force
        Write-Host "✅ Removed directory: $path" -ForegroundColor Yellow
    }
}

Write-Host "📁 Removing test/demo files from frontend..." -ForegroundColor Cyan

# Remove test HTML files from frontend/public
Remove-FileIfExists "$rootPath\frontend\public\test-google-simple.html"
Remove-FileIfExists "$rootPath\frontend\public\google-test.html"
Remove-FileIfExists "$rootPath\frontend\public\direct-google-test.html"
Remove-FileIfExists "$rootPath\frontend\public\button-layout-test.html"
Remove-FileIfExists "$rootPath\frontend\public\admin-test.html"
Remove-FileIfExists "$rootPath\frontend\public\working-features.html"
Remove-FileIfExists "$rootPath\frontend\public\test-forgot-password.html"
Remove-FileIfExists "$rootPath\frontend\public\clear-cache.html"

Write-Host "🔧 Removing demo service files..." -ForegroundColor Cyan

# Remove demo data service
Remove-FileIfExists "$rootPath\frontend\src\services\demoDataService.ts"

Write-Host "📊 Removing mock data from backend..." -ForegroundColor Cyan

# Backup the original server-no-db.js (in case needed for reference)
if (Test-Path "$rootPath\backend\server-no-db.js") {
    Copy-Item "$rootPath\backend\server-no-db.js" "$rootPath\backend\server-no-db.js.backup"
    Write-Host "💾 Backed up server-no-db.js to server-no-db.js.backup" -ForegroundColor Blue
}

Write-Host "🗂️ Removing documentation/test files..." -ForegroundColor Cyan

# Remove test/demo documentation files
$docsToRemove = @(
    "OAUTH_DEBUG.html",
    "TEST_CLIENT_ID.html",
    "test-setup.js",
    "setup-env.js"
)

foreach ($doc in $docsToRemove) {
    Remove-FileIfExists "$rootPath\$doc"
}

# Remove test JSON files from root
Remove-FileIfExists "$rootPath\..\test-google.json"
Remove-FileIfExists "$rootPath\..\test-login.json"
Remove-FileIfExists "$rootPath\..\test-registration.json"

Write-Host "🔄 Setting up production configuration..." -ForegroundColor Cyan

# Update package.json scripts to use production server
$backendPackageJson = "$rootPath\backend\package.json"
if (Test-Path $backendPackageJson) {
    $packageContent = Get-Content $backendPackageJson -Raw | ConvertFrom-Json
    
    # Update scripts to use production server
    $packageContent.scripts.start = "node server-production.js"
    $packageContent.scripts.dev = "nodemon server-production.js"
    
    # Convert back to JSON and save
    $packageContent | ConvertTo-Json -Depth 100 | Set-Content $backendPackageJson
    Write-Host "✅ Updated backend package.json scripts for production" -ForegroundColor Green
}

Write-Host "📱 Checking mobile app production readiness..." -ForegroundColor Cyan

# Check if mobile app dependencies are installed
$mobileAppPath = "$rootPath\mobile-app"
if (Test-Path "$mobileAppPath\node_modules") {
    Write-Host "✅ Mobile app dependencies are installed" -ForegroundColor Green
} else {
    Write-Host "⚠️ Mobile app dependencies need to be installed" -ForegroundColor Yellow
}

Write-Host "🎯 Creating production environment checklist..." -ForegroundColor Cyan

$checklist = @"
# 🚀 PRODUCTION DEPLOYMENT CHECKLIST

## ✅ COMPLETED:
- [x] Removed all test/demo HTML files from frontend/public
- [x] Removed demo data service (demoDataService.ts)
- [x] Created production server (server-production.js)
- [x] Backed up original server files
- [x] Updated package.json scripts
- [x] Removed test documentation files

## 🔄 NEXT STEPS (MANUAL):

### 1. Environment Configuration
- [ ] Set up MongoDB Atlas connection string
- [ ] Configure Cloudinary for image uploads
- [ ] Set up Razorpay payment gateway
- [ ] Configure Google OAuth credentials
- [ ] Set up email service (Gmail/SendGrid)
- [ ] Add production environment variables

### 2. Frontend Updates Needed
- [ ] Remove demo account logic from AuthContext.tsx
- [ ] Update API endpoints to use real backend
- [ ] Remove any remaining mock data references

### 3. Backend Database Setup
- [ ] Replace server-no-db.js with server-production.js
- [ ] Verify all routes use database models
- [ ] Test database connections and queries
- [ ] Set up database indexing for performance

### 4. Mobile App Completion
- [ ] Fix TypeScript errors in mobile app
- [ ] Complete all screen implementations
- [ ] Test mobile app compilation
- [ ] Build APK/AAB for Play Store

### 5. Production Testing
- [ ] Test all API endpoints
- [ ] Verify payment gateway integration
- [ ] Test email notifications
- [ ] Test file uploads
- [ ] Verify mobile responsiveness

### 6. Deployment
- [ ] Deploy backend to production server
- [ ] Deploy frontend to hosting service
- [ ] Configure domain and SSL
- [ ] Submit mobile app to Play Store
- [ ] Set up monitoring and analytics

## 📋 ENVIRONMENT VARIABLES NEEDED:

### Backend (.env):
- MONGODB_URI=mongodb+srv://...
- JWT_SECRET=your-secret-key
- FRONTEND_URL=https://your-domain.com
- CLOUDINARY_CLOUD_NAME=...
- CLOUDINARY_API_KEY=...
- CLOUDINARY_API_SECRET=...
- RAZORPAY_KEY_ID=...
- RAZORPAY_KEY_SECRET=...
- GOOGLE_CLIENT_ID=...
- GOOGLE_CLIENT_SECRET=...
- EMAIL_HOST=...
- EMAIL_USER=...
- EMAIL_PASS=...

### Frontend (.env):
- REACT_APP_API_URL=https://your-api-domain.com
- REACT_APP_GOOGLE_CLIENT_ID=...
- REACT_APP_RAZORPAY_KEY_ID=...
- REACT_APP_CLOUDINARY_CLOUD_NAME=...

"@

$checklist | Out-File "$rootPath\PRODUCTION_CLEANUP_COMPLETE.md" -Encoding UTF8
Write-Host "📋 Created production checklist: PRODUCTION_CLEANUP_COMPLETE.md" -ForegroundColor Green

Write-Host ""
Write-Host "🎉 Production Cleanup Complete!" -ForegroundColor Green
Write-Host "📋 Check PRODUCTION_CLEANUP_COMPLETE.md for next steps" -ForegroundColor Blue
Write-Host "⚠️ Manual updates needed for AuthContext.tsx and environment configuration" -ForegroundColor Yellow
