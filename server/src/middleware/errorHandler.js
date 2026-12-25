export function notFound(req, res, next) {
  const error = new Error(`Not found: ${req.method} ${req.path}`);
  error.status = 404;
  next(error);
}

// Express recognises an error handler by its four parameters.
export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status || 500;
  if (status >= 500) {
    console.error(error);
  }

  // Details of unexpected errors stay in the server log.
  const message = status >= 500 ? 'Something went wrong on the server' : error.message;
  res.status(status).json({ message });
}
