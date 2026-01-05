const express = require('express');
const moduleController = require('../controllers/moduleController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

// Get all modules
router.get('/', moduleController.getAllModules);

// Get module detail
router.get('/:id', moduleController.getModuleDetail);

// Get quiz
router.get('/:moduleId/quiz', isAuthenticated, moduleController.getQuiz);

// Submit quiz
router.post('/:moduleId/quiz/:quizId/submit', isAuthenticated, moduleController.submitQuiz);

// Get user progress
router.get('/api/progress', isAuthenticated, moduleController.getUserProgress);

module.exports = router;
