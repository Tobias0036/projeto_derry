const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'shalumoplaces_jwt_secret_key_2026';

// Middleware to verify JWT from cookies
const requireAuth = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
      return res.status(401).json({ success: false, message: 'Usuário não autenticado.' });
    }
    return res.redirect('/login');
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    res.locals.user = decoded; // For template rendering access
    next();
  } catch (err) {
    res.clearCookie('token');
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
      return res.status(401).json({ success: false, message: 'Sessão expirada. Faça login novamente.' });
    }
    return res.redirect('/login');
  }
};

// Middleware to restrict access to specific roles
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        return res.status(401).json({ success: false, message: 'Não autorizado.' });
      }
      return res.redirect('/login');
    }

    if (!roles.includes(req.user.tipo)) {
      if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        return res.status(403).json({ success: false, message: 'Acesso negado: permissões insuficientes.' });
      }
      return res.status(403).render('pages/error', { 
        message: 'Acesso Negado. Você não tem permissão para visualizar esta página.',
        error: { status: 403 }
      });
    }
    next();
  };
};

// Check current user details for rendering views
const checkUser = (req, res, next) => {
  const token = req.cookies.token;
  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      res.locals.user = decoded;
    } catch (err) {
      res.locals.user = null;
    }
  } else {
    res.locals.user = null;
  }
  next();
};

module.exports = {
  requireAuth,
  requireRole,
  checkUser
};
