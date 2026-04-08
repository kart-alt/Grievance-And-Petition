# Test API endpoints

# 1. Login to get token
Write-Host "=== Testing Login Endpoint ===" -ForegroundColor Cyan
$loginBody = @{
    email = "citizen1@example.com"
    password = "password123"
} | ConvertTo-Json

try {
    $loginResponse = Invoke-WebRequest -Uri "http://localhost:3000/api/auth/login" `
        -Method POST `
        -Headers @{"Content-Type" = "application/json"} `
        -Body $loginBody -ErrorAction Stop
    
    $loginData = $loginResponse.Content | ConvertFrom-Json
    $token = $loginData.token
    $userId = $loginData.user.id
    
    Write-Host "[OK] Login successful" -ForegroundColor Green
    Write-Host "User: $($loginData.user.name)" -ForegroundColor Green
    Write-Host "Token: $($token.Substring(0, 30))..." -ForegroundColor Green
    Write-Host ""
    
    # 2. Create a grievance with ML predictions
    Write-Host "=== Testing Grievance Creation with ML ===" -ForegroundColor Cyan
    $grievanceBody = @{
        title = "Broken street light on Main Street"
        description = "The street light at the corner of Main Street and 5th Avenue has been out for 2 weeks causing serious safety concerns at night"
        location = @{
            area = "Downtown"
            city = "Springfield"
        }
    } | ConvertTo-Json
    
    $grievanceResponse = Invoke-WebRequest -Uri "http://localhost:3000/api/grievances" `
        -Method POST `
        -Headers @{
            "Content-Type" = "application/json"
            "Authorization" = "Bearer $token"
        } `
        -Body $grievanceBody -ErrorAction Stop
    
    $grievanceData = $grievanceResponse.Content | ConvertFrom-Json
    
    Write-Host "[OK] Grievance created successfully" -ForegroundColor Green
    Write-Host "ID: $($grievanceData._id)" -ForegroundColor Green
    Write-Host "Title: $($grievanceData.title)" -ForegroundColor Green
    Write-Host "ML Category Prediction: $($grievanceData.mlPredictions.category.predicted) (Confidence: $($grievanceData.mlPredictions.category.confidence))" -ForegroundColor Green
    Write-Host "ML Priority Prediction: $($grievanceData.mlPredictions.priority.predicted) (Confidence: $($grievanceData.mlPredictions.priority.confidence))" -ForegroundColor Green
    Write-Host "ML Department: $($grievanceData.mlPredictions.department.predicted)" -ForegroundColor Green
    Write-Host "Status: $($grievanceData.status)" -ForegroundColor Green
    Write-Host ""
    
    # 3. List grievances
    Write-Host "=== Testing List Grievances ===" -ForegroundColor Cyan
    $listResponse = Invoke-WebRequest -Uri "http://localhost:3000/api/grievances" `
        -Method GET `
        -Headers @{"Authorization" = "Bearer $token"} -ErrorAction Stop
    
    $listData = $listResponse.Content | ConvertFrom-Json
    
    Write-Host "[OK] Listed grievances" -ForegroundColor Green
    Write-Host "Total grievances: $($listData.pagination.total_items)" -ForegroundColor Green
    $listData.grievances | ForEach-Object {
        Write-Host "  - $($_.title) [$($_.status)]" -ForegroundColor Yellow
    }
    Write-Host ""
    
    # 4. Create a petition
    Write-Host "=== Testing Petition Creation ===" -ForegroundColor Cyan
    $petitionBody = @{
        title = "Improve Public Transportation"
        description = "The current public transportation system is unreliable and overcrowded"
        background = "Many citizens spend over 2 hours commuting daily"
        successStatement = "Increase bus frequency to every 15 minutes"
        category = "Infrastructure"
        target_signatures = 500
        tags = @("transport", "infrastructure")
    } | ConvertTo-Json
    
    $petitionResponse = Invoke-WebRequest -Uri "http://localhost:3000/api/petitions" `
        -Method POST `
        -Headers @{
            "Content-Type" = "application/json"
            "Authorization" = "Bearer $token"
        } `
        -Body $petitionBody -ErrorAction Stop
    
    $petitionData = $petitionResponse.Content | ConvertFrom-Json
    
    Write-Host "[OK] Petition created successfully" -ForegroundColor Green
    Write-Host "ID: $($petitionData._id)" -ForegroundColor Green
    Write-Host "Title: $($petitionData.title)" -ForegroundColor Green
    Write-Host "Target Signatures: $($petitionData.target_signatures)" -ForegroundColor Green
    Write-Host "Status: $($petitionData.status)" -ForegroundColor Green
    Write-Host ""
    
    # 5. Sign the petition
    Write-Host "=== Testing Sign Petition ===" -ForegroundColor Cyan
    $signBody = @{
        email = "signer@example.com"
        full_name = "John Signer"
    } | ConvertTo-Json
    
    $signResponse = Invoke-WebRequest -Uri "http://localhost:3000/api/petitions/$($petitionData._id)/sign" `
        -Method POST `
        -Headers @{
            "Content-Type" = "application/json"
            "Authorization" = "Bearer $token"
        } `
        -Body $signBody -ErrorAction Stop
    
    $signData = $signResponse.Content | ConvertFrom-Json
    
    Write-Host "[OK] Petition signed successfully" -ForegroundColor Green
    Write-Host "Signatures collected: $($signData.petition_progress.current_signatures)" -ForegroundColor Green
    Write-Host "Progress: $($signData.petition_progress.progress_percent)%" -ForegroundColor Green
    Write-Host ""
    
    Write-Host "=== All Tests Passed ===" -ForegroundColor Green
    
} catch {
    Write-Host "[ERROR] $($_.Exception.Message)" -ForegroundColor Red
}
