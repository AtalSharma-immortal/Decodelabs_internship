const express = require("express");
const router = express.Router();

const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/tasks.controller");
const { validateTask, validateIdParam } = require("../middleware/validate");

// Resources are nouns, HTTP methods are verbs — RESTful naming throughout.
router.get("/", getAllTasks);
router.get("/:id", validateIdParam, getTaskById);
router.post("/", validateTask, createTask);
router.put("/:id", validateIdParam, validateTask, updateTask);
router.delete("/:id", validateIdParam, deleteTask);

module.exports = router;
