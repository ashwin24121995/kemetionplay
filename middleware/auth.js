// Check if user is authenticated
exports.isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  res.redirect('/auth/login?next=' + req.originalUrl);
};

// Check if user is NOT authenticated (for login/register pages)
exports.isNotAuthenticated = (req, res, next) => {
  if (!req.session || !req.session.userId) {
    return next();
  }
  res.redirect('/dashboard');
};

// Attach user info to res.locals for templates
exports.attachUser = (req, res, next) => {
  if (req.session && req.session.userId) {
    res.locals.userId = req.session.userId;
    res.locals.username = req.session.username;
    res.locals.isLoggedIn = true;
  } else {
    res.locals.isLoggedIn = false;
  }
  next();
};
