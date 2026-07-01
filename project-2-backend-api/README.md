# 🧠 Project 2 — Backend API Development

**DecodeLabs Full Stack Development Industrial Training | Batch 2026**

> "Project 1 was the skin. Project 2 is the life." — a simple, well-structured REST API that proves the application's brain works before any database or frontend gets bolted on.

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-completed-brightgreen)]()

---

## 📌 About This Project

This repository is **Project 2** of my DecodeLabs internship: a backend REST API built with **Node.js and Express** that manages a simple task list. It focuses purely on backend fundamentals — no frontend, no database — to demonstrate:

- Designing and building RESTful API endpoints (`GET`, `POST`, `PUT`, `DELETE`)
- Handling and validating user input from requests
- Returning correct, meaningful HTTP status codes
- Structuring an Express project the way production codebases are organized

This is part of a larger internship repo — Project 1 (Frontend) precedes this, and future projects (database integration, authentication, deployment) will build on top of it.

## ✅ Requirements Covered

| Requirement (from brief) | Where it's implemented |
|---|---|
| Create API endpoints (GET / POST) | `src/routes/tasks.routes.js` — plus PUT/DELETE for a fuller CRUD demo |
| Handle user input and responses | `src/controllers/tasks.controller.js` |
| Validate basic data | `src/middleware/validate.js` |

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Data layer:** In-memory store (`src/data/db.js`) — kept intentionally simple so the request/response logic is the focus, not database setup
- **Testing:** Lightweight built-in smoke tests (`tests/tasks.test.js`)

## 📂 Project Structure

```
project-2-backend-api/
├── server.js                    # App entry point
├── src/
│   ├── routes/
│   │   └── tasks.routes.js      # Route definitions (RESTful naming)
│   ├── controllers/
│   │   └── tasks.controller.js  # Request handling & business logic
│   ├── middleware/
│   │   ├── validate.js          # Input validation
│   │   └── errorHandler.js      # 404 + centralized error handling
│   ├── data/
│   │   └── db.js                # In-memory data store
│   └── utils/
│       └── responseHandler.js   # Standardized JSON response format
├── tests/
│   └── tasks.test.js            # Smoke tests
├── docs/
│   └── API_DOCUMENTATION.md     # Full endpoint reference
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/decodelabs-internship.git
cd decodelabs-internship/project-2-backend-api

# 2. Install dependencies
npm install

# 3. (Optional) copy the example env file
cp .env.example .env

# 4. Start the server
npm start
```

The API will be running at **`http://localhost:5000`**.

For development with auto-restart on file changes:
```bash
npm run dev
```

### Running Tests

With the server running in one terminal, run in another:
```bash
npm test
```

## 📖 API Overview

Full reference with request/response examples: **[docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md)**

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks` | Get all tasks (supports `?completed=true`) |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update an existing task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

**Quick example:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Complete Project 2"}'
```

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 3,
    "title": "Complete Project 2",
    "description": "",
    "completed": false,
    "createdAt": "2026-07-01T12:00:00.000Z"
  }
}
```

## 🎯 Design Principles Followed

- **REST-ful naming** — resources are nouns (`/tasks`), HTTP methods carry the verb (`GET`, `POST`, `PUT`, `DELETE`)
- **Never trust the client** — every incoming request is validated before it touches the data layer
- **Meaningful status codes** — `200`/`201`/`204` for success, `400`/`404` for client errors, `500` for server errors
- **Consistent response shape** — every response follows `{ success, message, data/errors }` so it's predictable to consume
- **Separation of concerns** — routes, controllers, middleware, and data access each live in their own layer

## 🔮 What's Next

This API currently uses an in-memory store, so data resets when the server restarts. Planned follow-ups in later projects:
- Persist data with a real database (MongoDB / PostgreSQL)
- Add authentication (JWT-based)
- Connect this API to the Project 1 frontend
- Deploy to a live environment (Render / Railway)

## 👤 Author

**Your Name**
Full Stack Development Intern — DecodeLabs, Batch 2026

- GitHub: [@your-username](https://github.com/your-username)
- Email: your.email@example.com

## 🙏 Acknowledgment

Built as part of the **Full Stack Development Industrial Training** program by **[DecodeLabs](https://www.decodelabs.tech)**.

📧 decodelabs.tech@gmail.com · 📍 Greater Lucknow, India

## 📄 License

This project is licensed under the [MIT License](LICENSE).
