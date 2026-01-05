const pool = require('../config/db');

class Quiz {
  static async create(moduleId, title) {
    const [result] = await pool.execute(
      'INSERT INTO quizzes (module_id, title) VALUES (?, ?)',
      [moduleId, title]
    );
    return result.insertId;
  }

  static async getByModuleId(moduleId) {
    const [rows] = await pool.execute(
      'SELECT * FROM quizzes WHERE module_id = ?',
      [moduleId]
    );
    return rows[0];
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM quizzes WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async getWithQuestions(id) {
    const quiz = await this.getById(id);
    if (!quiz) return null;

    const [questions] = await pool.execute(
      'SELECT id, quiz_id, question_text, options, correct_option_index, explanation FROM questions WHERE quiz_id = ? ORDER BY id ASC',
      [id]
    );

    quiz.questions = questions.map(q => ({
      ...q,
      options: JSON.parse(q.options)
    }));

    return quiz;
  }

  static async addQuestion(quizId, questionText, options, correctOptionIndex, explanation) {
    const [result] = await pool.execute(
      'INSERT INTO questions (quiz_id, question_text, options, correct_option_index, explanation) VALUES (?, ?, ?, ?, ?)',
      [quizId, questionText, JSON.stringify(options), correctOptionIndex, explanation]
    );
    return result.insertId;
  }

  static async getQuestionCount(quizId) {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) as count FROM questions WHERE quiz_id = ?',
      [quizId]
    );
    return rows[0].count;
  }

  static async recordResponse(userId, questionId, selectedOptionIndex, isCorrect) {
    await pool.execute(
      'INSERT INTO quiz_responses (user_id, question_id, selected_option_index, is_correct) VALUES (?, ?, ?, ?)',
      [userId, questionId, selectedOptionIndex, isCorrect]
    );
  }

  static async getUserQuizScore(userId, quizId) {
    const [rows] = await pool.execute(
      `SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) as correct
      FROM quiz_responses qr
      JOIN questions q ON qr.question_id = q.id
      WHERE qr.user_id = ? AND q.quiz_id = ?`,
      [userId, quizId]
    );
    return rows[0];
  }
}

module.exports = Quiz;
