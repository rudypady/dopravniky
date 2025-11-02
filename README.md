# 🚀 Aplikácia pre správu dopravníkových pásov

Moderná webová aplikácia pre vyhľadávanie, správu a administráciu dopravníkových pásov.

## ✨ Funkcie

### 🔍 Verejná stránka
- **Pokročilé vyhľadávanie** - podľa kódu alebo názvu
- **Dynamické filtrovanie**:
  - Šírka pásu (100-1200 mm)
  - Dĺžka pásu (10-500 m)
  - Farba (Zelený, Biely, Čierny)
  - Vlastnosti (Drsný, Pogumovaný)
- **Zobrazenie detailov** - kompletné informácie o páse
- **Responzívny dizajn** - funguje na všetkých zariadeniach
- **Dark mode** - automatické prepínanie svetlého/tmavého režimu

### 🔐 Admin panel
- **Správa pásov**:
  - Pridávanie nových pásov
  - Editácia existujúcich pásov
  - Mazanie pásov
- **Bezpečné prihlásenie** - s BCrypt hashovaním hesiel
- **Prehľadný dashboard** - so všetkými pásmi
- **Rýchle akcie** - zobrazenie, editácia, mazanie

## 🛠️ Technológie

- **Backend**: Node.js + Express.js
- **Databáza**: SQLite (better-sqlite3)
- **Frontend**: EJS templates + Tailwind CSS
- **Autentifikácia**: Express Session + BCrypt
- **Ikony**: Material Symbols

## 📦 Inštalácia

### 1. Nainštalujte závislosti

```powershell
npm install
```

### 2. Inicializujte databázu

```powershell
npm run init-db
```

### 3. Naplňte databázu testovacími dátami

```powershell
npm run seed
```

### 4. Spustite server

```powershell
npm start
```

Pre vývojový režim s automatickým reštartom:

```powershell
npm run dev
```

## 🌐 Prístup k aplikácii

- **Verejná stránka**: http://localhost:3000
- **Admin panel**: http://localhost:3000/admin

### 🔑 Admin prihlasovacie údaje

- **Užívateľské meno**: `admin`
- **Heslo**: `admin123`

## 📁 Štruktúra projektu

```
dopravnikove-pasy/
├── database/
│   ├── init.js          # Inicializácia databázy
│   ├── seed.js          # Testové dáta
│   └── db.js            # Databázové operácie
├── views/
│   ├── index.ejs        # Hlavná vyhľadávacia stránka
│   ├── belt-detail.ejs  # Detail pásu
│   └── admin/
│       ├── login.ejs    # Prihlásenie
│       ├── dashboard.ejs # Admin dashboard
│       └── belt-form.ejs # Formulár pre pásy
├── public/
│   └── js/
│       ├── tailwind-config.js
│       └── filters.js   # JavaScript pre filtre
├── server.js            # Express server
├── package.json
└── .env                 # Konfigurácia
```

## 🎨 Dizajn

Aplikácia používa moderný, minimalistický dizajn s:
- Tailwind CSS framework
- Material Design ikony
- Svetlý a tmavý režim
- Responzívne rozloženie
- Smooth animácie a prechody

## 📊 Databázový model

### Tabuľka `belts`
- `id` - Primárny kľúč
- `code` - Unikátny kód pásu (napr. DP-00123)
- `name` - Názov pásu
- `width` - Šírka v mm
- `length` - Dĺžka v metroch
- `color` - Farba pásu
- `is_rough` - Drsný povrch (boolean)
- `is_rubberized` - Pogumovaný (boolean)
- `description` - Popis
- `price` - Cena v EUR
- `stock` - Skladové množstvo
- `image_url` - URL obrázku
- `created_at` - Dátum vytvorenia
- `updated_at` - Dátum aktualizácie

### Tabuľka `users`
- `id` - Primárny kľúč
- `username` - Užívateľské meno
- `password` - Hashované heslo
- `role` - Rola (admin)
- `created_at` - Dátum vytvorenia

## 🔧 Konfigurácia

Nastavenia v súbore `.env`:

```env
PORT=3000
SESSION_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

## 📝 API Endpointy

### Verejné
- `GET /` - Hlavná vyhľadávacia stránka
- `GET /belt/:id` - Detail pásu
- `GET /api/belts` - API endpoint pre vyhľadávanie (AJAX)

### Admin (vyžaduje prihlásenie)
- `GET /admin` - Admin dashboard
- `GET /admin/belt/new` - Formulár pre nový pás
- `POST /admin/belt/new` - Vytvorenie pásu
- `GET /admin/belt/edit/:id` - Formulár pre editáciu
- `POST /admin/belt/edit/:id` - Aktualizácia pásu
- `POST /admin/belt/delete/:id` - Vymazanie pásu
- `GET /admin/logout` - Odhlásenie

### Autentifikácia
- `GET /admin/login` - Prihlásenie
- `POST /admin/login` - Spracovanie prihlásenia

## 🚀 Produkčné nasadenie

1. Zmeňte `SESSION_SECRET` v `.env` na silný náhodný reťazec
2. Nastavte `NODE_ENV=production`
3. Zmeňte admin heslo v `database/seed.js`
4. Použite process manager (PM2, Forever)
5. Nastavte reverse proxy (Nginx, Apache)

## 🤝 Prispievanie

Návrhy na vylepšenia a pull requesty sú vítané!

## 📄 Licencia

ISC

---

**Vytvorené s ❤️ pre efektívnu správu dopravníkových pásov**
