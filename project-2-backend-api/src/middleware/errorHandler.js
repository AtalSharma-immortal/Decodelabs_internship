const { error } = require("../utils/responseHandler");

/**
 * Catches routes that don't match anything -> 404 Not Found
 */
const notFound = (req, res, next) => {
  error(res, 404, `Route ${req.method} ${req.originalUrl} not found`);
};

/**
 * Centralized error handler. Any next(err) call in the app lands
 * here, keeping error formatting in one place -> 500 Internal Server Error
 */
const globalErrorHandler = (err, req, res, next) => {
  console.error("Unhandled error:", err);
  error(res, 500, "Something went wrong on the server");
};

module.exports = { notFound, globalErrorHandler };
