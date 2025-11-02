const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class DB {
  constructor() {
    this.db = new sqlite3.Database(path.join(__dirname, 'dopravnikove_pasy.db'));
  }

  // Pomocná funkcia pre promisifikáciu
  _run(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve(this);
      });
    });
  }

  _get(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  _all(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  // Užívatelia
  getUserByUsername(username) {
    return this._get('SELECT * FROM users WHERE username = ?', [username]);
  }

  // Pásy - vyhľadávanie a filtrovanie
  searchBelts(filters = {}) {
    let query = 'SELECT * FROM belts WHERE 1=1';
    const params = [];

    if (filters.search) {
      query += ' AND (code LIKE ? OR name LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    if (filters.minWidth) {
      query += ' AND width >= ?';
      params.push(filters.minWidth);
    }

    if (filters.maxWidth) {
      query += ' AND width <= ?';
      params.push(filters.maxWidth);
    }

    if (filters.minLength) {
      query += ' AND length >= ?';
      params.push(filters.minLength);
    }

    if (filters.maxLength) {
      query += ' AND length <= ?';
      params.push(filters.maxLength);
    }

    if (filters.color) {
      query += ' AND color = ?';
      params.push(filters.color);
    }

    if (filters.isRough !== undefined) {
      query += ' AND is_rough = ?';
      params.push(filters.isRough ? 1 : 0);
    }

    if (filters.isRubberized !== undefined) {
      query += ' AND is_rubberized = ?';
      params.push(filters.isRubberized ? 1 : 0);
    }

    // Radenie
    const sortBy = filters.sortBy || 'code';
    const sortOrder = filters.sortOrder || 'ASC';
    query += ` ORDER BY ${sortBy} ${sortOrder}`;

    // Stránkovanie
    if (filters.limit) {
      query += ' LIMIT ?';
      params.push(filters.limit);
      
      if (filters.offset) {
        query += ' OFFSET ?';
        params.push(filters.offset);
      }
    }

    return this._all(query, params);
  }

  // Získať všetky pásy
  getAllBelts() {
    return this._all('SELECT * FROM belts ORDER BY code ASC');
  }

  // Získať pás podľa ID
  getBeltById(id) {
    return this._get('SELECT * FROM belts WHERE id = ?', [id]);
  }

  // Získať pás podľa kódu
  getBeltByCode(code) {
    return this._get('SELECT * FROM belts WHERE code = ?', [code]);
  }

  // Vytvoriť nový pás
  async createBelt(belt) {
    const sql = `
      INSERT INTO belts (code, name, width, length, color, is_rough, is_rubberized, description, price, stock, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const result = await this._run(sql, [
      belt.code,
      belt.name,
      belt.width,
      belt.length,
      belt.color,
      belt.is_rough ? 1 : 0,
      belt.is_rubberized ? 1 : 0,
      belt.description,
      belt.price,
      belt.stock,
      belt.image_url
    ]);
    return result.lastID;
  }

  // Aktualizovať pás
  async updateBelt(id, belt) {
    const sql = `
      UPDATE belts 
      SET code = ?, name = ?, width = ?, length = ?, color = ?, 
          is_rough = ?, is_rubberized = ?, description = ?, price = ?, 
          stock = ?, image_url = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    const result = await this._run(sql, [
      belt.code,
      belt.name,
      belt.width,
      belt.length,
      belt.color,
      belt.is_rough ? 1 : 0,
      belt.is_rubberized ? 1 : 0,
      belt.description,
      belt.price,
      belt.stock,
      belt.image_url,
      id
    ]);
    return result.changes > 0;
  }

  // Vymazať pás
  async deleteBelt(id) {
    const result = await this._run('DELETE FROM belts WHERE id = ?', [id]);
    return result.changes > 0;
  }

  // Získať počet pásov
  async getBeltsCount(filters = {}) {
    let query = 'SELECT COUNT(*) as count FROM belts WHERE 1=1';
    const params = [];

    if (filters.search) {
      query += ' AND (code LIKE ? OR name LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    if (filters.color) {
      query += ' AND color = ?';
      params.push(filters.color);
    }

    const result = await this._get(query, params);
    return result.count;
  }

  // Získať dostupné farby
  async getAvailableColors() {
    const rows = await this._all('SELECT DISTINCT color FROM belts ORDER BY color');
    return rows.map(row => row.color);
  }

  close() {
    this.db.close();
  }
}

module.exports = new DB();
