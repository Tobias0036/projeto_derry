const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');

// Mount authentication sub-routes
router.use('/auth', authRoutes);

// Mount user management sub-routes
router.use('/users', userRoutes);

module.exports = router;
