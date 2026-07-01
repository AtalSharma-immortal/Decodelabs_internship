# API Documentation — Task Manager API

Base URL (local): `http://localhost:5000`

All responses are JSON and follow this shape:

```json
{
  "success": true,
  "message": "Human-readable summary",
  "data": { }
}
```

Error responses look like:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["title is required and must be a non-empty string"]
}
```

---

## Endpoints

### 1. Health Check
`GET /`

Confirms the server is running.

| Status | Meaning |
|---|---|
| 200 | Server is healthy |

---

### 2. Get All Tasks
`GET /api/tasks`

Optional query parameter:
- `completed` — `true` or `false`, filters tasks by completion status.

**Example:** `GET /api/tasks?completed=true`

| Status | Meaning |
|---|---|
| 200 | Tasks returned successfully |

---

### 3. Get a Single Task
`GET /api/tasks/:id`

| Status | Meaning |
|---|---|
| 200 | Task found and returned |
| 400 | `id` is not a positive integer |
| 404 | No task with that `id` exists |

---

### 4. Create a Task
`POST /api/tasks`

**Body:**
```json
{
  "title": "Learn Express middleware",
  "description": "Understand request/response lifecycle",
  "completed": false
}
```

`title` is required. `description` and `completed` are optional.

| Status | Meaning |
|---|---|
| 201 | Task created |
| 400 | Missing/invalid `title`, or invalid field types |

---

### 5. Update a Task
`PUT /api/tasks/:id`

**Body:** any subset of `title`, `description`, `completed`.

| Status | Meaning |
|---|---|
| 200 | Task updated |
| 400 | Invalid `id` or invalid field types |
| 404 | No task with that `id` exists |

---

### 6. Delete a Task
`DELETE /api/tasks/:id`

| Status | Meaning |
|---|---|
| 204 | Task deleted (no response body) |
| 400 | `id` is not a positive integer |
| 404 | No task with that `id` exists |

---

## Status Code Reference

| Code | Name | Used When |
|---|---|---|
| 200 | OK | Successful GET/PUT |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Failed validation |
| 404 | Not Found | Resource or route doesn't exist |
| 500 | Internal Server Error | Unexpected server-side failure |

## Testing with curl

```bash
# Get all tasks
curl http://localhost:5000/api/tasks

# Create a task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Ship Project 2"}'

# Update a task
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete a task
curl -X DELETE http://localhost:5000/api/tasks/1
```
