const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authLimiter } = require('../middleware/rateLimiter');
const { registerRules, loginRules, validate } = require('../middleware/validators');
const passport = require('../config/passport');
const jwt = require('jsonwebtoken');
const { secret, expiresIn } = require('../config/jwt');
const pool = require('../config/db');

// Register
router.post('/register', authLimiter, registerRules, validate, authController.register);

// Login
router.post('/login', authLimiter, loginRules, validate, authController.login);

// Google OAuth - redirection vers Google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google OAuth - callback
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/login', session: false }),
  async (req, res) => {
    const token = jwt.sign(
      { id: req.user.id, role: req.user.role },
      secret,
      { expiresIn }
    );
    const { rows } = await pool.query('SELECT * FROM users where id=$1',[req.user.id]);
    let callbackUrl=`http://localhost:5173/auth/callback?token=${token}&username=${rows[0].username}`;
    res.redirect(callbackUrl);
  }
);

module.exports = router;