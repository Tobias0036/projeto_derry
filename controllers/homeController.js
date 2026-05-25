const User = require('../models/User');

class HomeController {
  // Render home page (home.ejs - previously index.html)
  static renderHome(req, res) {
    res.render('pages/home');
  }

  // Render client & provider login page (login.ejs - previously login.html)
  static renderLogin(req, res) {
    // If already logged in, redirect to respective dashboard
    if (req.user) {
      if (req.user.tipo === 'cliente') return res.redirect('/painel-cliente');
      if (req.user.tipo === 'prestador') return res.redirect('/painel-prestador');
      if (req.user.tipo === 'admin') return res.redirect('/admin-dashboard');
    }
    res.render('pages/login');
  }

  // Render admin login page (login-admin.ejs - previously login-admin.html)
  static renderLoginAdmin(req, res) {
    if (req.user && req.user.tipo === 'admin') {
      return res.redirect('/admin-dashboard');
    }
    res.render('pages/login-admin');
  }

  // Render client register page (cadastro-cliente.ejs)
  static renderCadastroCliente(req, res) {
    res.render('pages/cadastro-cliente');
  }

  // Render provider register page (cadastro-prestador.ejs)
  static renderCadastroPrestador(req, res) {
    res.render('pages/cadastro-prestador');
  }

  // Render client panel (painel-cliente.ejs)
  static renderPainelCliente(req, res) {
    res.render('pages/painel-cliente');
  }

  // Render provider panel (painel-prestador.ejs)
  static renderPainelPrestador(req, res) {
    res.render('pages/painel-prestador');
  }

  // Render admin dashboard (admin-dashboard.ejs)
  static renderAdminDashboard(req, res) {
    res.render('pages/admin-dashboard');
  }
}

module.exports = HomeController;
