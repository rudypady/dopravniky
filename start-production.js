const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Štartujeme aplikáciu...');

// Kontrola či existuje databáza
const dbPath = path.join(__dirname, 'database', 'dopravnikove_pasy.db');

if (!fs.existsSync(dbPath)) {
    console.log('📦 Inicializujeme databázu...');
    try {
        execSync('node database/init.js', { stdio: 'inherit' });
        
        console.log('🌱 Pridávame testové dáta...');
        execSync('node database/seed.js', { stdio: 'inherit' });
    } catch (error) {
        console.error('❌ Chyba pri inicializácii databázy:', error.message);
        process.exit(1);
    }
} else {
    console.log('✅ Databáza už existuje');
}

// Spustenie servera
console.log('🌐 Spúšťame server...');
require('./server.js');
