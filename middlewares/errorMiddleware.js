// Global Error Handler Middleware
const errorHandler = (err, req, res, next) => {
  console.error('SERVER ERROR:', err.stack || err.message);

  const statusCode = err.status || 500;
  const message = err.message || 'Ocorreu um erro interno no servidor.';

  // If API route or AJAX request, send JSON
  if (req.path.startsWith('/api/') || req.xhr || (req.headers.accept && req.headers.accept.indexOf('json') > -1)) {
    return res.status(statusCode).json({
      success: false,
      message: message,
      error: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }

  // Otherwise render the EJS error page
  res.status(statusCode).render('pages/error', {
    message: message,
    error: process.env.NODE_ENV === 'development' ? err : { status: statusCode }
  });
};

module.exports = errorHandler;
