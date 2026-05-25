const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const { requireAuth } = require('../middlewares/authMiddleware');

// User profile update routes will go here

module.exports = router;
