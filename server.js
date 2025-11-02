require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('./database/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hodín
}));

// Middleware pre kontrolu prihlásenia
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  res.redirect('/admin/login');
}

// ==================== VEREJNÉ STRÁNKY ====================

// Hlavná stránka - vyhľadávanie
app.get('/', async (req, res) => {
  const filters = {
    search: req.query.search || '',
    minWidth: req.query.minWidth ? parseInt(req.query.minWidth) : null,
    maxWidth: req.query.maxWidth ? parseInt(req.query.maxWidth) : null,
    minLength: req.query.minLength ? parseInt(req.query.minLength) : null,
    maxLength: req.query.maxLength ? parseInt(req.query.maxLength) : null,
    color: req.query.color || null,
    isRough: req.query.isRough === 'true' ? true : (req.query.isRough === 'false' ? false : undefined),
    isRubberized: req.query.isRubberized === 'true' ? true : (req.query.isRubberized === 'false' ? false : undefined),
    sortBy: req.query.sortBy || 'code',
    sortOrder: req.query.sortOrder || 'ASC'
  };

  const belts = await db.searchBelts(filters);
  const colors = await db.getAvailableColors();

  res.render('index', { belts, colors, filters });
});

// Detail pásu
app.get('/belt/:id', async (req, res) => {
  const belt = await db.getBeltById(req.params.id);
  if (!belt) {
    return res.status(404).send('Pás nenájdený');
  }
  res.render('belt-detail', { belt });
});

// API endpoint pre AJAX vyhľadávanie
app.get('/api/belts', async (req, res) => {
  const filters = {
    search: req.query.search || '',
    minWidth: req.query.minWidth ? parseInt(req.query.minWidth) : null,
    maxWidth: req.query.maxWidth ? parseInt(req.query.maxWidth) : null,
    minLength: req.query.minLength ? parseInt(req.query.minLength) : null,
    maxLength: req.query.maxLength ? parseInt(req.query.maxLength) : null,
    color: req.query.color || null,
    isRough: req.query.isRough === 'true' ? true : undefined,
    isRubberized: req.query.isRubberized === 'true' ? true : undefined,
    sortBy: req.query.sortBy || 'code',
    sortOrder: req.query.sortOrder || 'ASC',
    limit: req.query.limit ? parseInt(req.query.limit) : 50,
    offset: req.query.offset ? parseInt(req.query.offset) : 0
  };

  const belts = await db.searchBelts(filters);
  const total = await db.getBeltsCount(filters);

  res.json({
    belts,
    total,
    limit: filters.limit,
    offset: filters.offset
  });
});

// ==================== ADMIN STRÁNKY ====================

// Prihlásenie - zobrazenie formulára
app.get('/admin/login', (req, res) => {
  if (req.session && req.session.userId) {
    return res.redirect('/admin');
  }
  res.render('admin/login', { error: null });
});

// Prihlásenie - spracovanie
app.post('/admin/login', async (req, res) => {
  const { username, password } = req.body;
  
  const user = await db.getUserByUsername(username);
  
  if (!user) {
    return res.render('admin/login', { error: 'Nesprávne prihlasovacie údaje' });
  }

  const isValid = await bcrypt.compare(password, user.password);
  
  if (!isValid) {
    return res.render('admin/login', { error: 'Nesprávne prihlasovacie údaje' });
  }

  req.session.userId = user.id;
  req.session.username = user.username;
  res.redirect('/admin');
});

// Odhlásenie
app.get('/admin/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
});

// Admin dashboard
app.get('/admin', requireAuth, async (req, res) => {
  const belts = await db.getAllBelts();
  res.render('admin/dashboard', { 
    belts, 
    username: req.session.username,
    success: req.query.success || null 
  });
});

// Pridať nový pás - zobrazenie formulára
app.get('/admin/belt/new', requireAuth, (req, res) => {
  res.render('admin/belt-form', { 
    belt: null, 
    username: req.session.username,
    error: null 
  });
});

// Pridať nový pás - spracovanie
app.post('/admin/belt/new', requireAuth, async (req, res) => {
  try {
    const belt = {
      code: req.body.code,
      name: req.body.name,
      width: parseInt(req.body.width),
      length: parseInt(req.body.length),
      color: req.body.color,
      is_rough: req.body.is_rough === 'on',
      is_rubberized: req.body.is_rubberized === 'on',
      description: req.body.description,
      price: parseFloat(req.body.price),
      stock: parseInt(req.body.stock),
      image_url: req.body.image_url || null
    };

    await db.createBelt(belt);
    res.redirect('/admin?success=created');
  } catch (error) {
    res.render('admin/belt-form', { 
      belt: req.body, 
      username: req.session.username,
      error: 'Chyba pri vytváraní pásu: ' + error.message 
    });
  }
});

// Editovať pás - zobrazenie formulára
app.get('/admin/belt/edit/:id', requireAuth, async (req, res) => {
  const belt = await db.getBeltById(req.params.id);
  if (!belt) {
    return res.status(404).send('Pás nenájdený');
  }
  res.render('admin/belt-form', { 
    belt, 
    username: req.session.username,
    error: null 
  });
});

// Editovať pás - spracovanie
app.post('/admin/belt/edit/:id', requireAuth, async (req, res) => {
  try {
    const belt = {
      code: req.body.code,
      name: req.body.name,
      width: parseInt(req.body.width),
      length: parseInt(req.body.length),
      color: req.body.color,
      is_rough: req.body.is_rough === 'on',
      is_rubberized: req.body.is_rubberized === 'on',
      description: req.body.description,
      price: parseFloat(req.body.price),
      stock: parseInt(req.body.stock),
      image_url: req.body.image_url || null
    };

    await db.updateBelt(req.params.id, belt);
    res.redirect('/admin?success=updated');
  } catch (error) {
    const belt = await db.getBeltById(req.params.id);
    res.render('admin/belt-form', { 
      belt, 
      username: req.session.username,
      error: 'Chyba pri aktualizácii pásu: ' + error.message 
    });
  }
});

// Vymazať pás
app.post('/admin/belt/delete/:id', requireAuth, async (req, res) => {
  await db.deleteBelt(req.params.id);
  res.redirect('/admin?success=deleted');
});

// ==================== SPUSTENIE SERVERA ====================

app.listen(PORT, () => {
  console.log('🚀 Server beží na http://localhost:' + PORT);
  console.log('📊 Admin panel: http://localhost:' + PORT + '/admin');
  console.log('🔐 Prihlásenie: admin / admin123');
});
