const User = require('../models/User');

// Restricted regions for compliance
const RESTRICTED_REGIONS = [
  'Assam', 'Andhra Pradesh', 'Odisha', 'Telangana', 
  'Nagaland', 'Sikkim', 'Tamil Nadu', 'Meghalaya'
];

exports.getRegister = (req, res) => {
  res.render('auth/register', { title: 'Register - Kemetion Play' });
};

exports.postRegister = async (req, res) => {
  try {
    const { username, email, password, confirmPassword, region, age_confirmation } = req.body;

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      return res.render('auth/register', { 
        error: 'All fields are required',
        title: 'Register - Kemetion Play'
      });
    }

    if (password !== confirmPassword) {
      return res.render('auth/register', { 
        error: 'Passwords do not match',
        title: 'Register - Kemetion Play'
      });
    }

    if (password.length < 6) {
      return res.render('auth/register', { 
        error: 'Password must be at least 6 characters',
        title: 'Register - Kemetion Play'
      });
    }

    if (!age_confirmation) {
      return res.render('auth/register', { 
        error: 'You must confirm that you are 18 or older',
        title: 'Register - Kemetion Play'
      });
    }

    if (RESTRICTED_REGIONS.includes(region)) {
      return res.render('auth/register', { 
        error: `Access is not available in ${region}. This service is not available in your region.`,
        title: 'Register - Kemetion Play'
      });
    }

    // Check if user exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.render('auth/register', { 
        error: 'Email already registered',
        title: 'Register - Kemetion Play'
      });
    }

    const existingUsername = await User.findByUsername(username);
    if (existingUsername) {
      return res.render('auth/register', { 
        error: 'Username already taken',
        title: 'Register - Kemetion Play'
      });
    }

    // Create user
    const userId = await User.create(username, email, password, region);
    await User.update18Plus(userId);

    res.redirect('/auth/login?success=Registration successful. Please login.');
  } catch (error) {
    console.error('Registration error:', error);
    res.render('auth/register', { 
      error: 'An error occurred during registration',
      title: 'Register - Kemetion Play'
    });
  }
};

exports.getLogin = (req, res) => {
  const success = req.query.success || null;
  res.render('auth/login', { title: 'Login - Kemetion Play', success });
};

exports.postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render('auth/login', { 
        error: 'Email and password are required',
        title: 'Login - Kemetion Play'
      });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.render('auth/login', { 
        error: 'Invalid email or password',
        title: 'Login - Kemetion Play'
      });
    }

    if (!user.password_hash) {
      return res.render('auth/login', { 
        error: 'This account uses Google login. Please use Google to sign in.',
        title: 'Login - Kemetion Play'
      });
    }

    const isPasswordValid = await User.verifyPassword(password, user.password_hash);
    if (!isPasswordValid) {
      return res.render('auth/login', { 
        error: 'Invalid email or password',
        title: 'Login - Kemetion Play'
      });
    }

    // Update last login
    await User.updateLastLogin(user.id);

    // Set session
    req.session.userId = user.id;
    req.session.username = user.username;

    res.redirect('/dashboard');
  } catch (error) {
    console.error('Login error:', error);
    res.render('auth/login', { 
      error: 'An error occurred during login',
      title: 'Login - Kemetion Play'
    });
  }
};

exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send('Could not log out');
    }
    res.redirect('/');
  });
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.session.userId);
    res.render('auth/profile', { 
      title: 'Profile - Kemetion Play',
      user
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).send('Error loading profile');
  }
};
