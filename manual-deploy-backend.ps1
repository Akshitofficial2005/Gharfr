# Manual Backend Deployment to Render
# Run this script to deploy backend changes directly to Render

Write-Host "🚀 Manual Backend Deployment to Render" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Step 1: Check if we have the backend files with fixes
Write-Host "`n1. Checking backend files..." -ForegroundColor Yellow

$backendPath = ".\backend"
$serverFile = "$backendPath\server-no-db.js"

if (Test-Path $serverFile) {
    Write-Host "✅ Backend files found" -ForegroundColor Green
} else {
    Write-Host "❌ Backend files not found in $backendPath" -ForegroundColor Red
    exit 1
}

# Step 2: Create a separate git repository for backend deployment
Write-Host "`n2. Creating temporary deployment repository..." -ForegroundColor Yellow

$tempDir = "ghar-backend-deploy-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
New-Item -ItemType Directory -Path $tempDir -Force | Out-Null
Set-Location $tempDir

# Initialize git
git init
git remote add origin https://github.com/Akshitofficial2005/Gharfr.git

# Step 3: Copy only backend files
Write-Host "`n3. Copying backend files..." -ForegroundColor Yellow

$sourceBackend = "..\backend"
Copy-Item -Path "$sourceBackend\*" -Destination "." -Recurse -Force

# Remove sensitive files
Remove-Item -Path ".env*" -Force -ErrorAction SilentlyContinue
Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path ".git" -Recurse -Force -ErrorAction SilentlyContinue

# Step 4: Create deployment-specific files
Write-Host "`n4. Creating deployment configuration..." -ForegroundColor Yellow

# Create a clean package.json for production
$packageJson = @{
    name = "ghar-backend"
    version = "1.0.0"
    description = "Ghar PG Booking Backend"
    main = "server-no-db.js"
    scripts = @{
        start = "node server-no-db.js"
        dev = "nodemon server-no-db.js"
    }
    dependencies = @{
        express = "^4.18.2"
        cors = "^2.8.5"
        bcryptjs = "^2.4.3"
        jsonwebtoken = "^9.0.2"
        dotenv = "^16.3.1"
        helmet = "^7.0.0"
        morgan = "^1.10.0"
        "express-rate-limit" = "^6.8.1"
        "express-validator" = "^7.0.1"
    }
} | ConvertTo-Json -Depth 3

Set-Content -Path "package.json" -Value $packageJson

# Create Procfile for Render
Set-Content -Path "Procfile" -Value "web: node server-no-db.js"

# Create deployment marker
Set-Content -Path "DEPLOY_TIMESTAMP.md" -Value "# Backend Deployment`n`nDeployed: $(Get-Date)`nIncludes: /auth/me endpoint + CORS fixes for https://gharfr.vercel.app"

Write-Host "`n5. Manual deployment options:" -ForegroundColor Yellow
Write-Host "Option A: Direct file upload to Render dashboard" -ForegroundColor Cyan
Write-Host "Option B: Create new GitHub repository" -ForegroundColor Cyan
Write-Host "Option C: Force push to existing repository" -ForegroundColor Cyan

Write-Host "`n📁 Backend files ready in: $PWD" -ForegroundColor Green
Write-Host "`n🌐 Next steps:" -ForegroundColor Yellow
Write-Host "1. Go to Render dashboard: https://dashboard.render.com" -ForegroundColor White
Write-Host "2. Find your backend service (ghar-02ex)" -ForegroundColor White
Write-Host "3. Go to Settings > Build and Deploy" -ForegroundColor White
Write-Host "4. Upload the files from this directory" -ForegroundColor White
Write-Host "5. Or connect to a new GitHub repository" -ForegroundColor White

# Return to original directory
Set-Location ..

Write-Host "`n✅ Manual deployment package created!" -ForegroundColor Green
