/**
 * Global error handling middleware
 */
export default function errorHandler(err, req, res, next) {
  console.error("Error stack:", err.stack || err);

  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    success: false,
    message,
    // optionally include stack trace in development mode
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}
