const express = require('express');
const router = express.Router();
const HomeController = require('../controllers/homeController');
const { requireAuth, requireRole, checkUser } = require('../middlewares/authMiddleware');

// Apply checkUser globally to views to display dynamic navbars (e.g. login / logout state)
router.use(checkUser);

// Public routes
router.get('/', HomeController.renderHome);
router.get('/login', HomeController.renderLogin);
router.get('/login-admin', HomeController.renderLoginAdmin);
router.get('/cadastro-cliente', HomeController.renderCadastroCliente);
router.get('/cadastro-prestador', HomeController.renderCadastroPrestador);

// Protected routes (require authorization and specific roles)
router.get('/painel-cliente', requireAuth, requireRole(['cliente']), HomeController.renderPainelCliente);
router.get('/painel-prestador', requireAuth, requireRole(['prestador']), HomeController.renderPainelPrestador);
router.get('/admin-dashboard', requireAuth, requireRole(['admin']), HomeController.renderAdminDashboard);

module.exports = router;
