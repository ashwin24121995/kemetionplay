const express = require('express');
const authController = require('../controllers/authController');
const { isAuthenticated, isNotAuthenticated } = require('../middleware/auth');

const router = express.Router();

// Register
router.get('/register', isNotAuthenticated, authController.getRegister);
router.post('/register', isNotAuthenticated, authController.postRegister);

// Login
router.get('/login', isNotAuthenticated, authController.getLogin);
router.post('/login', isNotAuthenticated, authController.postLogin);

// Logout
router.get('/logout', isAuthenticated, authController.logout);

// Profile
router.get('/profile', isAuthenticated, authController.getProfile);

module.exports = router;
