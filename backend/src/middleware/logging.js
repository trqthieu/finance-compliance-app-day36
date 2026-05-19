/**
 * Logging middleware for audit trail
 * Logs all incoming requests with metadata
 */
function loggingMiddleware(req, res, next) {
  const startTime = Date.now();

  // Log request
  const requestLog = {
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path,
    ip: req.ip || req.connection.remoteAddress,
    userAgent: req.get('user-agent'),
    query: req.query,
  };

  console.log('Request:', JSON.stringify(requestLog));

  // Capture response
  const originalSend = res.send;
  res.send = function (data) {
    const duration = Date.now() - startTime;

    // Log response
    const responseLog = {
      timestamp: new Date().toISOString(),
      method: req.method,
      path: req.path,
      statusCode: res.statusCode,
      duration: `${duration}ms`
    };

    console.log('Response:', JSON.stringify(responseLog));

    originalSend.call(this, data);
  };

  next();
}

module.exports = { loggingMiddleware };
