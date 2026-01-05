const Forum = require('../models/Forum');

exports.getForum = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const posts = await Forum.getTopLevelPosts(limit, offset);
    const totalPosts = await Forum.getPostCount();
    const totalPages = Math.ceil(totalPosts / limit);

    res.render('forum/index', {
      title: 'Community Forum - Kemetion Play',
      posts,
      currentPage: page,
      totalPages,
      isLoggedIn: !!req.session.userId
    });
  } catch (error) {
    console.error('Error fetching forum:', error);
    res.status(500).send('Error loading forum');
  }
};

exports.getThread = async (req, res) => {
  try {
    const { id } = req.params;
    const thread = await Forum.getThreadWithReplies(id);

    if (!thread) {
      return res.status(404).send('Thread not found');
    }

    res.render('forum/thread', {
      title: `${thread.title} - Kemetion Play`,
      thread,
      isLoggedIn: !!req.session.userId
    });
  } catch (error) {
    console.error('Error fetching thread:', error);
    res.status(500).send('Error loading thread');
  }
};

exports.getNewPost = (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/auth/login?next=/forum/new');
  }

  res.render('forum/new-post', {
    title: 'New Post - Kemetion Play',
    isLoggedIn: true
  });
};

exports.postNewPost = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).send('Not authenticated');
    }

    const { title, content } = req.body;

    if (!title || !content) {
      return res.render('forum/new-post', {
        error: 'Title and content are required',
        title: 'New Post - Kemetion Play',
        isLoggedIn: true
      });
    }

    const postId = await Forum.createPost(req.session.userId, title, content);
    res.redirect(`/forum/${postId}`);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).send('Error creating post');
  }
};

exports.postReply = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { parentPostId } = req.params;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const replyId = await Forum.createPost(req.session.userId, null, content, parentPostId);

    const reply = await Forum.getPostById(replyId);

    res.json({
      success: true,
      reply
    });
  } catch (error) {
    console.error('Error posting reply:', error);
    res.status(500).json({ error: 'Error posting reply' });
  }
};

exports.searchForum = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.length < 2) {
      return res.render('forum/search', {
        title: 'Search Forum - Kemetion Play',
        results: [],
        query: q,
        isLoggedIn: !!req.session.userId
      });
    }

    const results = await Forum.searchPosts(q);

    res.render('forum/search', {
      title: 'Search Forum - Kemetion Play',
      results,
      query: q,
      isLoggedIn: !!req.session.userId
    });
  } catch (error) {
    console.error('Error searching forum:', error);
    res.status(500).send('Error searching forum');
  }
};

exports.deletePost = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { id } = req.params;
    const post = await Forum.getPostById(id);

    if (!post || post.user_id !== req.session.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Forum.deletePost(id);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ error: 'Error deleting post' });
  }
};
