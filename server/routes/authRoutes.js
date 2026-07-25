const express = require('express');
const router = express.Router();
const { login, logout, getMe } = require('../controllers/authController');
const { loginValidator } = require('../validators/authValidator');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', loginValidator, login);
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);

module.exports = router;
