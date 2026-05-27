# Manual Frontend Deployment to Vercel
# Run this script to deploy frontend changes directly to Vercel

Write-Host "🌐 Manual Frontend Deployment to Vercel" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green

# Step 1: Check if we have the frontend files
Write-Host "`n1. Checking frontend files..." -ForegroundColor Yellow

$frontendPath = ".\frontend"
$packageFile = "$frontendPath\package.json"

if (Test-Path $packageFile) {
    Write-Host "✅ Frontend files found" -ForegroundColor Green
} else {
    Write-Host "❌ Frontend files not found in $frontendPath" -ForegroundColor Red
    exit 1
}

# Step 2: Create Vercel deployment directory
Write-Host "`n2. Creating Vercel deployment package..." -ForegroundColor Yellow

$tempDir = "ghar-frontend-deploy-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
New-Item -ItemType Directory -Path $tempDir -Force | Out-Null

# Step 3: Copy frontend files (excluding node_modules)
Write-Host "`n3. Copying frontend files..." -ForegroundColor Yellow

$sourceFrontend = ".\frontend"
$excludeItems = @("node_modules", ".git", ".env.local", "build", "dist", ".next")

Get-ChildItem -Path $sourceFrontend | Where-Object { 
    $_.Name -notin $excludeItems 
} | Copy-Item -Destination $tempDir -Recurse -Force

# Step 4: Configure for production
Write-Host "`n4. Configuring for production..." -ForegroundColor Yellow

Set-Location $tempDir

# Create production .env file
$prodEnv = @"
REACT_APP_API_URL=https://ghar-02ex.onrender.com/api
# REACT_APP_GOOGLE_CLIENT_ID removed
GENERATE_SOURCEMAP=false
"@

Set-Content -Path ".env.production" -Value $prodEnv

# Create vercel.json for optimal deployment
$vercelConfig = @{
    version = 2
    builds = @(
        @{
            src = "package.json"
            use = "@vercel/static-build"
            config = @{
                distDir = "build"
            }
        }
    )
    routes = @(
        @{
            src = "/static/(.*)"
            headers = @{
                "cache-control" = "public, max-age=31536000, immutable"
            }
        }
        @{
            src = "/(.*)"
            dest = "/index.html"
        }
    )
} | ConvertTo-Json -Depth 4

Set-Content -Path "vercel.json" -Value $vercelConfig

# Create deployment marker
Set-Content -Path "DEPLOY_TIMESTAMP.md" -Value "# Frontend Deployment`n`nDeployed: $(Get-Date)`nAPI URL: https://ghar-02ex.onrender.com/api`nIncludes: Updated auth flow + production configuration"

Write-Host "`n📁 Frontend files ready in: $PWD" -ForegroundColor Green
Write-Host "`n🌐 Manual deployment options:" -ForegroundColor Yellow

Write-Host "`nOption A: Vercel CLI (Recommended)" -ForegroundColor Cyan
Write-Host "1. Install Vercel CLI: npm i -g vercel" -ForegroundColor White
Write-Host "2. Run: vercel --prod" -ForegroundColor White
Write-Host "3. Follow the prompts" -ForegroundColor White

Write-Host "`nOption B: Vercel Dashboard" -ForegroundColor Cyan
Write-Host "1. Go to: https://vercel.com/dashboard" -ForegroundColor White
Write-Host "2. Import this folder as new project" -ForegroundColor White
Write-Host "3. Set build command: npm run build" -ForegroundColor White
Write-Host "4. Set output directory: build" -ForegroundColor White

Write-Host "`nOption C: GitHub + Vercel" -ForegroundColor Cyan
Write-Host "1. Create new GitHub repository" -ForegroundColor White
Write-Host "2. Push this folder to repository" -ForegroundColor White
Write-Host "3. Connect Vercel to the repository" -ForegroundColor White

# Return to original directory
Set-Location ..

Write-Host "`n✅ Manual deployment package created!" -ForegroundColor Green
