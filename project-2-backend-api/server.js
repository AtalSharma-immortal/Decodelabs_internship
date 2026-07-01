const express = require("express");
const tasksRouter = require("./src/routes/tasks.routes");
const { notFound, globalErrorHandler } = require("./src/middleware/errorHandler");
const { success } = require("./src/utils/responseHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// Parse incoming JSON request bodies
app.use(express.json());

// Simple request logger — handy while developing
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.originalUrl}`);
  next();
});

// Health check
app.get("/", (req, res) => {
  success(res, 200, "DecodeLabs Project 2 - Task API is running", {
    docs: "/api/tasks",
    status: "healthy",
  });
});

// API routes
app.use("/api/tasks", tasksRouter);

// 404 handler for unmatched routes
app.use(notFound);

// Centralized error handler (must be last)
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

module.exports = app;
