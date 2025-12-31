// Middleware to log requests
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const user = req.user ? `User: ${req.user.username}` : 'Public';
  console.log(`[${timestamp}] ${req.method} ${req.url} - ${user}`);
  next();
};

// Middleware to handle 404 errors
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
};

// Global error handler middleware
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
};

module.exports = {
  logger,
  notFound,
  errorHandler
};

