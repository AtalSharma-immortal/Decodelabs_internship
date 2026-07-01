const db = require("../data/db");
const { success, error } = require("../utils/responseHandler");

/**
 * GET /api/tasks
 * Optional query support: ?completed=true|false
 */
const getAllTasks = (req, res) => {
  let tasks = db.getAll();

  if (req.query.completed !== undefined) {
    const isCompleted = req.query.completed === "true";
    tasks = tasks.filter((t) => t.completed === isCompleted);
  }

  return success(res, 200, "Tasks retrieved successfully", tasks);
};

// GET /api/tasks/:id
const getTaskById = (req, res) => {
  const task = db.getById(req.params.id);
  if (!task) {
    return error(res, 404, `Task with id ${req.params.id} not found`);
  }
  return success(res, 200, "Task retrieved successfully", task);
};

// POST /api/tasks
const createTask = (req, res) => {
  const { title, description = "", completed = false } = req.body;
  const newTask = db.create({ title: title.trim(), description, completed });
  return success(res, 201, "Task created successfully", newTask);
};

// PUT /api/tasks/:id
const updateTask = (req, res) => {
  const existing = db.getById(req.params.id);
  if (!existing) {
    return error(res, 404, `Task with id ${req.params.id} not found`);
  }
  const updated = db.update(req.params.id, req.body);
  return success(res, 200, "Task updated successfully", updated);
};

// DELETE /api/tasks/:id
const deleteTask = (req, res) => {
  const existing = db.getById(req.params.id);
  if (!existing) {
    return error(res, 404, `Task with id ${req.params.id} not found`);
  }
  db.remove(req.params.id);
  // 204 No Content: successful deletion, no response body per HTTP spec
  return res.status(204).send();
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
