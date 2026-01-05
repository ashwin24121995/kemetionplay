const pool = require('../config/db');

class Forum {
  static async createPost(userId, title, content, parentPostId = null) {
    const [result] = await pool.execute(
      'INSERT INTO forum_posts (user_id, title, content, parent_post_id) VALUES (?, ?, ?, ?)',
      [userId, title, content, parentPostId]
    );
    return result.insertId;
  }

  static async getPostById(id) {
    const [rows] = await pool.execute(
      `SELECT fp.*, u.username, u.created_at as user_created_at
       FROM forum_posts fp
       JOIN users u ON fp.user_id = u.id
       WHERE fp.id = ?`,
      [id]
    );
    return rows[0];
  }

  static async getTopLevelPosts(limit = 20, offset = 0) {
    const [rows] = await pool.execute(
      `SELECT fp.*, u.username, 
              (SELECT COUNT(*) FROM forum_posts WHERE parent_post_id = fp.id) as reply_count
       FROM forum_posts fp
       JOIN users u ON fp.user_id = u.id
       WHERE fp.parent_post_id IS NULL
       ORDER BY fp.created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    return rows;
  }

  static async getReplies(parentPostId) {
    const [rows] = await pool.execute(
      `SELECT fp.*, u.username
       FROM forum_posts fp
       JOIN users u ON fp.user_id = u.id
       WHERE fp.parent_post_id = ?
       ORDER BY fp.created_at ASC`,
      [parentPostId]
    );
    return rows;
  }

  static async getThreadWithReplies(postId) {
    const post = await this.getPostById(postId);
    if (!post || post.parent_post_id !== null) return null;

    const replies = await this.getReplies(postId);
    post.replies = replies;
    return post;
  }

  static async updatePost(postId, content) {
    await pool.execute(
      'UPDATE forum_posts SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [content, postId]
    );
  }

  static async deletePost(postId) {
    // Delete all replies first
    await pool.execute('DELETE FROM forum_posts WHERE parent_post_id = ?', [postId]);
    // Delete the post
    await pool.execute('DELETE FROM forum_posts WHERE id = ?', [postId]);
  }

  static async getPostCount() {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) as count FROM forum_posts WHERE parent_post_id IS NULL'
    );
    return rows[0].count;
  }

  static async searchPosts(query, limit = 20) {
    const [rows] = await pool.execute(
      `SELECT fp.*, u.username,
              (SELECT COUNT(*) FROM forum_posts WHERE parent_post_id = fp.id) as reply_count
       FROM forum_posts fp
       JOIN users u ON fp.user_id = u.id
       WHERE fp.parent_post_id IS NULL AND (fp.title LIKE ? OR fp.content LIKE ?)
       ORDER BY fp.created_at DESC
       LIMIT ?`,
      [`%${query}%`, `%${query}%`, limit]
    );
    return rows;
  }
}

module.exports = Forum;
