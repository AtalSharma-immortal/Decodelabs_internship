const { error } = require("../utils/responseHandler");

/**
 * Validates the body of a create/update task request.
 * "Never trust the client" — every field is checked before it
 * touches the data layer.
 */
const validateTask = (req, res, next) => {
  const { title, description, completed } = req.body;
  const errors = [];

  if (req.body === undefined || Object.keys(req.body || {}).length === 0) {
    return error(res, 400, "Request body cannot be empty");
  }

  if (req.method === "POST" || title !== undefined) {
    if (!title || typeof title !== "string" || title.trim().length === 0) {
      errors.push("title is required and must be a non-empty string");
    } else if (title.length > 100) {
      errors.push("title must be 100 characters or fewer");
    }
  }

  if (description !== undefined && typeof description !== "string") {
    errors.push("description must be a string");
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    errors.push("completed must be a boolean (true/false)");
  }

  if (errors.length > 0) {
    return error(res, 400, "Validation failed", errors);
  }

  next();
};

/**
 * Validates that :id route params are positive integers before
 * hitting the data layer.
 */
const validateIdParam = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return error(res, 400, "id parameter must be a positive integer");
  }
  req.params.id = id;
  next();
};

module.exports = { validateTask, validateIdParam };
