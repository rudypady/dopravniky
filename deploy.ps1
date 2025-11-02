# Deployment script pre produkciu

Write-Host "🚀 Začíname deployment..." -ForegroundColor Cyan

# 1. Kontrola Git
Write-Host "`n📦 Kontrola Git..." -ForegroundColor Yellow
if (-not (Test-Path .git)) {
    Write-Host "❌ Git repozitár neexistuje. Inicializujeme..." -ForegroundColor Red
    git init
    git add .
    git commit -m "Initial commit"
} else {
    Write-Host "✅ Git repozitár existuje" -ForegroundColor Green
}

# 2. Kontrola zmien
Write-Host "`n📝 Kontrola zmien..." -ForegroundColor Yellow
$changes = git status --porcelain
if ($changes) {
    Write-Host "📌 Nasledujúce súbory majú zmeny:" -ForegroundColor Cyan
    Write-Host $changes
    
    $commit = Read-Host "`nChcete commitnúť zmeny? (y/n)"
    if ($commit -eq "y") {
        $message = Read-Host "Zadajte commit message"
        git add .
        git commit -m "$message"
        Write-Host "✅ Zmeny commitnuté" -ForegroundColor Green
    }
}

# 3. Push na GitHub
Write-Host "`n🔼 Push na GitHub..." -ForegroundColor Yellow
$push = Read-Host "Chcete pushnúť na GitHub? (y/n)"
if ($push -eq "y") {
    git push
    Write-Host "✅ Push úspešný" -ForegroundColor Green
}

# 4. Informácie
Write-Host "`n`n================================" -ForegroundColor Cyan
Write-Host "✅ DEPLOYMENT PRIPRAVENÝ!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan

Write-Host "`n📋 Ďalšie kroky:" -ForegroundColor Yellow
Write-Host "1. Choďte na https://render.com" -ForegroundColor White
Write-Host "2. New + → Web Service" -ForegroundColor White
Write-Host "3. Pripojte GitHub repozitár" -ForegroundColor White
Write-Host "4. Nastavte:" -ForegroundColor White
Write-Host "   - Build: npm install && npm run init-db && npm run seed" -ForegroundColor Gray
Write-Host "   - Start: npm start" -ForegroundColor Gray
Write-Host "5. Deploy!" -ForegroundColor White

Write-Host "`n🔒 NEZABUDNITE:" -ForegroundColor Red
Write-Host "- Zmeniť admin heslo v database/seed.js" -ForegroundColor Yellow
Write-Host "- Zmeniť SESSION_SECRET v .env" -ForegroundColor Yellow

Write-Host "`n🎉 Hotovo! Aplikácia je pripravená na nasadenie." -ForegroundColor Green
