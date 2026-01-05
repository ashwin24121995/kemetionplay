const express = require('express');
const forumController = require('../controllers/forumController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

// Get forum main page
router.get('/', forumController.getForum);

// Search forum
router.get('/search', forumController.searchForum);

// Get thread
router.get('/:id', forumController.getThread);

// New post page
router.get('/new', isAuthenticated, forumController.getNewPost);

// Create new post
router.post('/new', isAuthenticated, forumController.postNewPost);

// Post reply
router.post('/:parentPostId/reply', isAuthenticated, forumController.postReply);

// Delete post
router.delete('/:id', isAuthenticated, forumController.deletePost);

module.exports = router;
