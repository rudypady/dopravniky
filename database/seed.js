const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'dopravnikove_pasy.db'));

// Vytvorenie admin používateľa
const hashedPassword = bcrypt.hashSync('admin123', 10);

db.serialize(() => {
  // Vymazanie existujúcich dát
  db.run('DELETE FROM belt_categories');
  db.run('DELETE FROM belts');
  db.run('DELETE FROM categories');
  db.run('DELETE FROM users');

  // Vloženie admin používateľa
  db.run('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', 
    ['admin', hashedPassword, 'admin']);

  // Kategórie
  const categories = [
    { name: 'Ťažké dopravníky', description: 'Pre ťažký priemysel a dopravu materiálov' },
    { name: 'Potravinárske pásy', description: 'Hygienické pásy pre potravinársky priemysel' },
    { name: 'Logistické pásy', description: 'Pre skladové a distribučné centrá' }
  ];

  const insertCategory = db.prepare('INSERT INTO categories (name, description) VALUES (?, ?)');
  categories.forEach(cat => {
    insertCategory.run(cat.name, cat.description);
  });
  insertCategory.finalize();

  // Dopravníkové pásy
  const insertBelt = db.prepare(`
    INSERT INTO belts (code, name, width, length, color, is_rough, is_rubberized, description, price, stock, image_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

const belts = [
  {
    code: 'DP-00123',
    name: 'Pás Zelený Hrubý 500',
    width: 500,
    length: 120,
    color: 'Zelený',
    is_rough: 1,
    is_rubberized: 0,
    description: 'Robustný zelený pás s hrubou textúrou pre ťažký priemysel',
    price: 1250.00,
    stock: 15,
    image_url: null
  },
  {
    code: 'DP-00124',
    name: 'Pás Biely Pogumovaný 800',
    width: 800,
    length: 250,
    color: 'Biely',
    is_rough: 0,
    is_rubberized: 1,
    description: 'Biely pogumovaný pás vhodný pre potravinársky priemysel',
    price: 2850.00,
    stock: 8,
    image_url: null
  },
  {
    code: 'DP-00125',
    name: 'Pás Štandardný Zelený 650',
    width: 650,
    length: 80,
    color: 'Zelený',
    is_rough: 0,
    is_rubberized: 0,
    description: 'Štandardný zelený pás pre všeobecné použitie',
    price: 890.00,
    stock: 25,
    image_url: null
  },
  {
    code: 'DP-00126',
    name: 'Pás Čierny Pogumovaný 1000',
    width: 1000,
    length: 150,
    color: 'Čierny',
    is_rough: 0,
    is_rubberized: 1,
    description: 'Široký čierny pogumovaný pás pre vysokú záťaž',
    price: 3200.00,
    stock: 5,
    image_url: null
  },
  {
    code: 'DP-00127',
    name: 'Pás Zelený Drsný 450',
    width: 450,
    length: 100,
    color: 'Zelený',
    is_rough: 1,
    is_rubberized: 0,
    description: 'Kompaktný drsný pás pre menšie dopravníky',
    price: 780.00,
    stock: 30,
    image_url: null
  },
  {
    code: 'DP-00128',
    name: 'Pás Biely Štandardný 600',
    width: 600,
    length: 200,
    color: 'Biely',
    is_rough: 0,
    is_rubberized: 0,
    description: 'Biely pás pre čisté prostredia',
    price: 1450.00,
    stock: 12,
    image_url: null
  },
  {
    code: 'DP-00129',
    name: 'Pás Čierny Drsný 750',
    width: 750,
    length: 180,
    color: 'Čierny',
    is_rough: 1,
    is_rubberized: 0,
    description: 'Drsný čierny pás s vysokou trvanlivosťou',
    price: 1680.00,
    stock: 10,
    image_url: null
  },
  {
    code: 'DP-00130',
    name: 'Pás Zelený Pogumovaný 900',
    width: 900,
    length: 220,
    color: 'Zelený',
    is_rough: 0,
    is_rubberized: 1,
    description: 'Široký zelený pogumovaný pás pre náročné aplikácie',
    price: 2950.00,
    stock: 6,
    image_url: null
  },
  {
    code: 'DP-00131',
    name: 'Pás Biely Drsný Pogumovaný 550',
    width: 550,
    length: 130,
    color: 'Biely',
    is_rough: 1,
    is_rubberized: 1,
    description: 'Premium biely pás s kombinovanými vlastnosťami',
    price: 1850.00,
    stock: 7,
    image_url: null
  },
  {
    code: 'DP-00132',
    name: 'Pás Čierny Štandardný 400',
    width: 400,
    length: 90,
    color: 'Čierny',
    is_rough: 0,
    is_rubberized: 0,
    description: 'Úzky čierny pás pre kompaktné systémy',
    price: 650.00,
    stock: 40,
    image_url: null
  }
];

  belts.forEach(belt => {
    insertBelt.run(
      belt.code,
      belt.name,
      belt.width,
      belt.length,
      belt.color,
      belt.is_rough,
      belt.is_rubberized,
      belt.description,
      belt.price,
      belt.stock,
      belt.image_url
    );
  });

  insertBelt.finalize(() => {
    console.log('✅ Databáza bola úspešne naplnená testovacími dátami!');
    console.log('👤 Admin prihlásenie:');
    console.log('   Užívateľské meno: admin');
    console.log('   Heslo: admin123');
    console.log(`📦 Pridaných ${belts.length} dopravníkových pásov`);
    
    db.close();
  });
});
