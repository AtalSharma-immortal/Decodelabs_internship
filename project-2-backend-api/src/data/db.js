/**
 * In-memory data store.
 *
 * For this project a simple in-memory array is used so the API's
 * request/response logic can be understood without the added
 * complexity of a database. Swapping this out for MongoDB/PostgreSQL
 * later only requires changing this file — routes and controllers
 * stay untouched.
 */

let tasks = [
  {
    id: 1,
    title: "Design REST endpoints",
    description: "Plan out GET/POST routes for the Task API",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Add input validation",
    description: "Reject malformed requests with 400 Bad Request",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

let nextId = 3;

module.exports = {
  getAll: () => tasks,
  getById: (id) => tasks.find((t) => t.id === id),
  create: (task) => {
    const newTask = { id: nextId++, createdAt: new Date().toISOString(), ...task };
    tasks.push(newTask);
    return newTask;
  },
  update: (id, updates) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return null;
    tasks[index] = { ...tasks[index], ...updates };
    return tasks[index];
  },
  remove: (id) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },
};
