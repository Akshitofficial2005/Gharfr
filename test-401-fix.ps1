# Quick 401 Error Status Check
# Run this in PowerShell to test if the CORS fix worked

Write-Host "🔍 Quick 401 Error Fix Test" -ForegroundColor Green
Write-Host "============================" -ForegroundColor Green

$API = "https://ghar-02ex.onrender.com/api"

try {
    Write-Host "`n1. Testing backend health..." -ForegroundColor Yellow
    $health = Invoke-RestMethod -Uri "$API/health" -Method GET
    Write-Host "✅ Backend online: $($health.status)" -ForegroundColor Green
    
    Write-Host "`n2. Testing admin login..." -ForegroundColor Yellow
    $loginBody = @{
        email = "admin@ghar.com"
        password = "admin123"
    } | ConvertTo-Json
    
    $login = Invoke-RestMethod -Uri "$API/auth/login" -Method POST -Body $loginBody -ContentType "application/json"
    Write-Host "✅ Login successful: $($login.user.name)" -ForegroundColor Green
    
    Write-Host "`n3. Testing /auth/me endpoint..." -ForegroundColor Yellow
    $headers = @{ 'Authorization' = "Bearer $($login.token)" }
    $authMe = Invoke-RestMethod -Uri "$API/auth/me" -Method GET -Headers $headers
    Write-Host "✅ Auth/me working: $($authMe.user.role)" -ForegroundColor Green
    
    Write-Host "`n4. Testing PG creation (the original problem)..." -ForegroundColor Yellow
    $pgBody = @{
        name = "PowerShell Test PG"
        location = @{ city = "Test City" }
        price = 10000
        description = "Testing 401 fix from PowerShell"
    } | ConvertTo-Json
    
    $pg = Invoke-RestMethod -Uri "$API/pgs" -Method POST -Body $pgBody -ContentType "application/json" -Headers $headers
    Write-Host "🎉 PG CREATION SUCCESSFUL!" -ForegroundColor Green
    Write-Host "   Created PG: $($pg.name)" -ForegroundColor Green
    Write-Host "   ID: $($pg.id)" -ForegroundColor Green
    
    Write-Host "`n🎯 RESULT: 401 ERROR IS COMPLETELY FIXED!" -ForegroundColor Green
    Write-Host "   Your app should work normally now." -ForegroundColor Green
    Write-Host "   Token: $($login.token.Substring(0,20))..." -ForegroundColor Cyan
    
} catch {
    if ($_.Exception.Message -like "*CORS*") {
        Write-Host "❌ CORS issue still exists:" -ForegroundColor Red
        Write-Host "   $($_.Exception.Message)" -ForegroundColor Red
        Write-Host "   Wait 1-2 more minutes for deployment." -ForegroundColor Yellow
    } elseif ($_.Exception.Message -like "*401*") {
        Write-Host "❌ 401 error still occurring:" -ForegroundColor Red
        Write-Host "   $($_.Exception.Message)" -ForegroundColor Red
    } else {
        Write-Host "❌ Test failed:" -ForegroundColor Red
        Write-Host "   $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host "`n🔧 If issues persist, run:" -ForegroundColor Cyan
Write-Host "   - Clear browser storage and login fresh" -ForegroundColor White
Write-Host "   - Wait for Render deployment (2-3 minutes)" -ForegroundColor White
