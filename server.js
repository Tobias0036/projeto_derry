require('dotenv').config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const sessionMiddleware = require('./config/session');
const logger = require('./middlewares/loggerMiddleware');
const errorHandler = require('./middlewares/errorMiddleware');

// Route imports
const webRoutes = require('./routes/webRoutes');
const htmlRoutes = require('./routes/htmlRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ==============================================
// VIEW ENGINE SETUP
// ==============================================
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ==============================================
// STATIC FILES
// ==============================================
// Serve public/ as static (css, js, images, uploads, html)
app.use(express.static(path.join(__dirname, 'public')));

// Also serve legacy assets/ folder for backward compatibility (banner images)
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// ==============================================
// MIDDLEWARE SETUP
// ==============================================
app.use(logger);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(sessionMiddleware);

// ==============================================
// ROUTES
// ==============================================

// API routes - served under /api prefix
app.use('/api', apiRoutes);

// Static HTML page routes - /about, /help, /terms, etc.
app.use('/', htmlRoutes);

// Dynamic EJS view routes - /, /login, /painel-cliente, etc.
app.use('/', webRoutes);

// ==============================================
// 404 HANDLER
// ==============================================
app.use((req, res, next) => {
  res.status(404).render('pages/error', {
    message: 'Página não encontrada.',
    error: { status: 404 }
  });
});

// ==============================================
// GLOBAL ERROR HANDLER
// ==============================================
app.use(errorHandler);

// ==============================================
// START SERVER
// ==============================================
app.listen(PORT, () => {
  console.log('==============================================');
  console.log(` SHALUMOPLACES BACKEND ONLINE`);
  console.log(` URL: http://localhost:${PORT}`);
  console.log(` Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log('==============================================');
});

module.exports = app;
