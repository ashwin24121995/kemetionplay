const pool = require('../config/db');

class Progress {
  static async getOrCreate(userId, moduleId) {
    const [rows] = await pool.execute(
      'SELECT * FROM user_progress WHERE user_id = ? AND module_id = ?',
      [userId, moduleId]
    );

    if (rows.length === 0) {
      await pool.execute(
        'INSERT INTO user_progress (user_id, module_id, status) VALUES (?, ?, ?)',
        [userId, moduleId, 'Not Started']
      );
      return { user_id: userId, module_id: moduleId, status: 'Not Started', quiz_score: null };
    }

    return rows[0];
  }

  static async updateStatus(userId, moduleId, status) {
    await pool.execute(
      'UPDATE user_progress SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND module_id = ?',
      [status, userId, moduleId]
    );
  }

  static async updateScore(userId, moduleId, score) {
    await pool.execute(
      'UPDATE user_progress SET quiz_score = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND module_id = ?',
      ['Completed', score, userId, moduleId]
    );
  }

  static async getUserProgress(userId) {
    const [rows] = await pool.execute(
      `SELECT up.*, m.title, m.difficulty 
       FROM user_progress up
       JOIN modules m ON up.module_id = m.id
       WHERE up.user_id = ?
       ORDER BY m.\`order\` ASC`,
      [userId]
    );
    return rows;
  }

  static async getUserModuleProgress(userId, moduleId) {
    const [rows] = await pool.execute(
      'SELECT * FROM user_progress WHERE user_id = ? AND module_id = ?',
      [userId, moduleId]
    );
    return rows[0];
  }

  static async getCompletionStats(userId) {
    const [rows] = await pool.execute(
      `SELECT 
        COUNT(*) as total_modules,
        SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed_modules,
        SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) as in_progress_modules,
        ROUND(AVG(CASE WHEN quiz_score IS NOT NULL THEN quiz_score ELSE 0 END), 2) as avg_score
      FROM user_progress
      WHERE user_id = ?`,
      [userId]
    );
    return rows[0];
  }
}

module.exports = Progress;
