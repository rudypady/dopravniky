# ⚡ RÝCHLY DEPLOYMENT - 5 MINÚT

## 🎯 Najjednoduchšia cesta - Render.com

### 1️⃣ Pripravte Git repozitár (1 min)
```powershell
git init
git add .
git commit -m "Deploy dopravnikove pasy"
```

### 2️⃣ Vytvorte GitHub repozitár (1 min)
1. Choďte na https://github.com/new
2. Pomenujte: `dopravnikove-pasy`
3. Skopírujte príkazy z GitHub:
```powershell
git remote add origin https://github.com/VÁŠ-USERNAME/dopravnikove-pasy.git
git branch -M main
git push -u origin main
```

### 3️⃣ Nasaďte na Render (3 min)
1. 🌐 https://render.com → **Sign Up** (zadarmo s GitHub)
2. 🆕 **New +** → **Web Service**
3. 🔗 Pripojte GitHub repozitár
4. ⚙️ **Vyplňte:**
   ```
   Name: dopravnikove-pasy
   Environment: Node
   Build Command: npm install && npm run init-db && npm run seed
   Start Command: npm start
   ```
5. 🚀 **Create Web Service**

### ✅ HOTOVO!
Vaša aplikácia beží na: `https://dopravnikove-pasy.onrender.com`

---

## 🔥 Ešte rýchlejšie - Railway.app

```powershell
# 1. Push na GitHub (ako vyššie)
git push

# 2. Choďte na https://railway.app
# 3. "New Project" → "Deploy from GitHub"
# 4. Vyberte repozitár → HOTOVO!
```

URL: `https://dopravnikove-pasy.up.railway.app`

---

## ⚠️ BEZPEČNOSŤ (DÔLEŽITÉ!)

Pred deploymentom zmeňte:

**1. Admin heslo** (`database/seed.js`):
```javascript
const hashedPassword = bcrypt.hashSync('SILNÉ-HESLO-2024!', 10);
```

**2. Session secret** (`.env`):
```
SESSION_SECRET=NahodnyRetazecMin32ZnakovDlhy123456
```

---

## 📱 Testovanie

Po deployme:
1. Otvorte `https://vaša-url.onrender.com`
2. Kliknite **Admin**
3. Prihláste sa: `admin` / `vaše-nové-heslo`
4. Skúste pridať nový pás

---

## 🆘 Problémy?

**Aplikácia nezobrazuje dáta?**
```
Render Dashboard → Logs → hľadajte chyby
```

**Port error?**
Server.js už má: `const PORT = process.env.PORT || 3000;` ✅

**Build fails?**
Skontrolujte `package.json` → `"engines"` nastavené ✅

---

## 💰 Ceny

- **Render Free**: 750 hodín/mesiac (stačí pre 1 projekt)
- **Railway Free**: $5 kredit/mesiac
- **Vercel Free**: Unlimited

**Odporúčanie:** Začnite s Render Free 🎉
