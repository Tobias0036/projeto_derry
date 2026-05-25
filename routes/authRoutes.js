const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { uploadProfile } = require('../middlewares/uploadMiddleware');

// Route for registering clients
router.post('/register-cliente', uploadProfile.single('foto'), AuthController.registerCliente);

// Route for registering providers
router.post('/register-prestador', uploadProfile.single('foto'), AuthController.registerPrestador);

// Route for universal login
router.post('/login', AuthController.login);

// Route for logout
router.post('/logout', AuthController.logout);

module.exports = router;
