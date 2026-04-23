const express = require('express');
const router = express.Router();

const auth = require('../controllers/authController');

router.post('/register', auth.register);
router.post('/login', auth.login);
router.get('/check', auth.check);
router.post('/logout', auth.logout);

module.exports = router; // 