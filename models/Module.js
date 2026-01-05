const pool = require('../config/db');

class Module {
  static async create(title, description, content, difficulty, order) {
    const [result] = await pool.execute(
      'INSERT INTO modules (title, description, content, difficulty, `order`) VALUES (?, ?, ?, ?, ?)',
      [title, description, content, difficulty, order]
    );
    return result.insertId;
  }

  static async getAll() {
    const [rows] = await pool.execute(
      'SELECT * FROM modules ORDER BY `order` ASC'
    );
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM modules WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async update(id, title, description, content, difficulty) {
    await pool.execute(
      'UPDATE modules SET title = ?, description = ?, content = ?, difficulty = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [title, description, content, difficulty, id]
    );
  }

  static async delete(id) {
    await pool.execute('DELETE FROM modules WHERE id = ?', [id]);
  }

  static async getWithQuiz(id) {
    const module = await this.getById(id);
    if (!module) return null;

    const [quizzes] = await pool.execute(
      'SELECT * FROM quizzes WHERE module_id = ?',
      [id]
    );

    module.quizzes = quizzes;
    return module;
  }

  static async getCount() {
    const [rows] = await pool.execute('SELECT COUNT(*) as count FROM modules');
    return rows[0].count;
  }
}

module.exports = Module;
