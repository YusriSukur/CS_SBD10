const db = require('../config/database');

class Item {
  static async findAll() {
    const result = await db.query('SELECT * FROM items ORDER BY id');
    return result.rows;
  }

  static async findById(id) {
    const result = await db.query('SELECT * FROM items WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async create({ name, description, price, stock, image_url }) {
    const result = await db.query(
      'INSERT INTO items (name, description, price, stock, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, description, price, stock, image_url]
    );
    return result.rows[0];
  }

  static async update(id, { name, description, price, stock, image_url }) {
    const result = await db.query(
      'UPDATE items SET name = COALESCE($1, name), description = COALESCE($2, description), price = COALESCE($3, price), stock = COALESCE($4, stock), image_url = COALESCE($5, image_url) WHERE id = $6 RETURNING *',
      [name, description, price, stock, image_url, id]
    );
    return result.rows[0];
  }


  static async decreaseStock(id, quantity) {
    const result = await db.query(
      'UPDATE items SET stock = stock - $1 WHERE id = $2 AND stock >= $1 RETURNING stock',
      [quantity, id]
    );
    return result.rows[0];
  }
}

module.exports = Item;