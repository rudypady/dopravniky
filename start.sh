#!/bin/sh

# Startup script pre produkčné prostredie
echo "🚀 Štartujeme aplikáciu..."

# Kontrola či existuje databáza
if [ ! -f "database/dopravnikove_pasy.db" ]; then
    echo "📦 Inicializujeme databázu..."
    node database/init.js
    
    echo "🌱 Pridávame testové dáta..."
    node database/seed.js
else
    echo "✅ Databáza už existuje"
fi

# Spustenie servera
echo "🌐 Spúšťame server..."
node server.js
