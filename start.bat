@echo off
REM Startup script pre Windows

echo 🚀 Štartujeme aplikáciu...

REM Kontrola či existuje databáza
if not exist "database\dopravnikove_pasy.db" (
    echo 📦 Inicializujeme databázu...
    node database/init.js
    
    echo 🌱 Pridávame testové dáta...
    node database/seed.js
) else (
    echo ✅ Databáza už existuje
)

REM Spustenie servera
echo 🌐 Spúšťame server...
node server.js
