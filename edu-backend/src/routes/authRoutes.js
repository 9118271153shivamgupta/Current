const express = require('express');
const router = express.Router();
const { registerStudent, registerCenter } = require('../controllers/authController');

// Student Registration Route
router.post('/register/student', registerStudent);

// Center Registration Route
router.post('/register/center', registerCenter);

module.exports = router;