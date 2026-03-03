const router = require('express').Router();

// Simple hardcoded login — username: Admin, password: Admin
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'Admin' && password === 'Admin') {
    return res.json({ success: true, message: 'Login successful' });
  }
  res.status(401).json({ success: false, message: 'Invalid username or password' });
});

module.exports = router;
