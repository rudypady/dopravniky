# 🚀 Nasadenie aplikácie na server

## ⚡ NAJRÝCHLEJŠIE RIEŠENIE - Render.com

### Krok 1: Príprava
1. Vytvorte Git repozitár (GitHub/GitLab)
2. Nahrajte celý projekt

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <váš-repo-url>
git push -u origin main
```

### Krok 2: Nasadenie na Render
1. Zaregistrujte sa na **https://render.com** (zadarmo)
2. Kliknite **New +** → **Web Service**
3. Pripojte GitHub repozitár
4. Vyplňte:
   - **Name**: `dopravnikove-pasy`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run init-db && npm run seed`
   - **Start Command**: `npm start`
5. Kliknite **Create Web Service**

✅ **Hotovo!** Aplikácia beží na `https://dopravnikove-pasy.onrender.com`

---

## 🚄 Railway.app (Alternatíva)

### Krok 1: Registrácia
1. Choďte na **https://railway.app**
2. Prihláste sa cez GitHub

### Krok 2: Nasadenie
1. Kliknite **New Project** → **Deploy from GitHub repo**
2. Vyberte váš repozitár
3. Railway automaticky detekuje Node.js

✅ **Hotovo!** Dostanete URL ako `dopravnikove-pasy.up.railway.app`

---

## 🔵 Vercel (Pre malé projekty)

```bash
# Nainštalujte Vercel CLI
npm install -g vercel

# V priečinku projektu spustite
vercel

# Pre produkciu
vercel --prod
```

✅ Aplikácia beží na `https://dopravnikove-pasy.vercel.app`

---

## 🐳 Docker (Pre vlastný server)

### 1. Vytvorte Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

RUN npm run init-db && npm run seed

EXPOSE 3000

CMD ["npm", "start"]
```

### 2. Spustite

```bash
docker build -t dopravnikove-pasy .
docker run -p 3000:3000 dopravnikove-pasy
```

---

## 🖥️ VPS Server (DigitalOcean, AWS, Azure)

### 1. Pripojte sa na server
```bash
ssh root@your-server-ip
```

### 2. Nainštalujte Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 3. Nahrajte projekt
```bash
git clone https://github.com/your-username/dopravnikove-pasy.git
cd dopravnikove-pasy
npm install
npm run init-db
npm run seed
```

### 4. Použite PM2 (process manager)
```bash
npm install -g pm2
pm2 start server.js --name dopravnikove-pasy
pm2 startup
pm2 save
```

### 5. Nastavte Nginx reverse proxy
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 📊 Porovnanie

| Služba | Cena | Zložitosť | Výkon | Odporúčanie |
|--------|------|-----------|-------|-------------|
| **Render.com** | Zadarmo | ⭐ Veľmi ľahké | Stredný | ✅ **NAJLEPŠIE pre začiatočníkov** |
| **Railway.app** | Zadarmo | ⭐ Veľmi ľahké | Dobrý | ✅ Výborná alternatíva |
| **Vercel** | Zadarmo | ⭐⭐ Ľahké | Výborný | ⚠️ Lepšie pre frontend |
| **VPS** | 5-20€/mes | ⭐⭐⭐⭐ Náročné | Najlepší | Pre pokročilých |
| **Docker** | Závisí | ⭐⭐⭐ Stredné | Výborný | Pre DevOps |

---

## 🔒 DÔLEŽITÉ pred nasadením!

### 1. Zmeňte admin heslo
V súbore `database/seed.js`:
```javascript
const hashedPassword = bcrypt.hashSync('VAŠE_SILNÉ_HESLO', 10);
```

### 2. Zmeňte SESSION_SECRET
V súbore `.env`:
```
SESSION_SECRET=super-tajny-nahodny-retazec-min-32-znakov
```

### 3. Aktualizujte package.json
Pridajte:
```json
"engines": {
  "node": ">=18.0.0"
}
```

---

## ✅ Kontrolný zoznam

- [ ] Git repozitár vytvorený
- [ ] Kód nahraný na GitHub
- [ ] Admin heslo zmenené
- [ ] SESSION_SECRET zmenený
- [ ] Render.com účet vytvorený
- [ ] Aplikácia nasadená
- [ ] Otestované prihlásenie
- [ ] URL zdieľané

---

## 🆘 Problémy?

### Databáza sa nevytvorila
```bash
# Pridajte do package.json
"postinstall": "npm run init-db && npm run seed"
```

### Port už používaný
```javascript
// V server.js
const PORT = process.env.PORT || 3000;
```

### CORS problémy
```bash
npm install cors
```
```javascript
const cors = require('cors');
app.use(cors());
```

---

## 📞 Kontakt a podpora

Ak máte problémy:
1. Skontrolujte logy: `npm run logs`
2. GitHub Issues vo vašom repozitári
3. Render Dashboard → Logs

**Úspešné nasadenie! 🎉**
