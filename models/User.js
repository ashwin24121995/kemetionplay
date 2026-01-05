const pool = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
  static async create(username, email, password, region = null) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO users (username, email, password_hash, region) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, region]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async findByUsername(username) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, username, email, is_18_plus, region, created_at, last_login FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async findByGoogleId(googleId) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE google_id = ?',
      [googleId]
    );
    return rows[0];
  }

  static async createGoogleUser(googleId, email, username) {
    const [result] = await pool.execute(
      'INSERT INTO users (google_id, email, username, is_18_plus) VALUES (?, ?, ?, 0)',
      [googleId, email, username]
    );
    return result.insertId;
  }

  static async verifyPassword(password, hash) {
    return await bcrypt.compare(password, hash);
  }

  static async update18Plus(userId) {
    await pool.execute(
      'UPDATE users SET is_18_plus = 1 WHERE id = ?',
      [userId]
    );
  }

  static async updateLastLogin(userId) {
    await pool.execute(
      'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?',
      [userId]
    );
  }

  static async getAll() {
    const [rows] = await pool.execute(
      'SELECT id, username, email, is_18_plus, region, created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  }
}

module.exports = User;
