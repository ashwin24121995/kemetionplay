const express = require('express');
const Module = require('../models/Module');
const Progress = require('../models/Progress');
const User = require('../models/User');

const router = express.Router();

// Homepage
router.get('/', async (req, res) => {
  try {
    const moduleCount = await Module.getCount();
    res.render('index', {
      title: 'Kemetion Play - Fantasy Cricket Education',
      moduleCount,
      isLoggedIn: !!req.session.userId
    });
  } catch (error) {
    console.error('Error loading homepage:', error);
    res.render('index', {
      title: 'Kemetion Play - Fantasy Cricket Education',
      moduleCount: 0,
      isLoggedIn: !!req.session.userId
    });
  }
});

// Dashboard (user profile page)
router.get('/dashboard', async (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/auth/login');
  }

  try {
    const user = await User.findById(req.session.userId);
    const progress = await Progress.getUserProgress(req.session.userId);
    const stats = await Progress.getCompletionStats(req.session.userId);

    res.render('dashboard', {
      title: 'Dashboard - Kemetion Play',
      user,
      progress,
      stats,
      isLoggedIn: true
    });
  } catch (error) {
    console.error('Error loading dashboard:', error);
    res.status(500).send('Error loading dashboard');
  }
});

// About page
router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About - Kemetion Play',
    isLoggedIn: !!req.session.userId
  });
});

// Privacy Policy
router.get('/privacy', (req, res) => {
  res.render('privacy', {
    title: 'Privacy Policy - Kemetion Play',
    isLoggedIn: !!req.session.userId
  });
});

// Terms of Use
router.get('/terms', (req, res) => {
  res.render('terms', {
    title: 'Terms of Use - Kemetion Play',
    isLoggedIn: !!req.session.userId
  });
});

// Fair Play Guidelines
router.get('/fair-play', (req, res) => {
  res.render('fair-play', {
    title: 'Fair Play & Community Guidelines - Kemetion Play',
    isLoggedIn: !!req.session.userId
  });
});

// Compliance
router.get('/compliance', (req, res) => {
  res.render('compliance', {
    title: 'Compliance & Responsible Learning - Kemetion Play',
    isLoggedIn: !!req.session.userId
  });
});

// Contact
router.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact - Kemetion Play',
    isLoggedIn: !!req.session.userId
  });
});

module.exports = router;
