/**
 * Lightweight smoke tests using Node's built-in http client against
 * a locally running instance of the server (no external test
 * framework needed, so anyone cloning the repo can run `npm test`
 * right away — just make sure `npm start` is running in another
 * terminal first, or read the note below).
 *
 * Usage:
 *   1. In one terminal: npm start
 *   2. In another terminal: npm test
 */

const http = require("http");

const BASE = "http://localhost:5000";
let passed = 0;
let failed = 0;

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const url = new URL(BASE + path);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method,
      headers: { "Content-Type": "application/json" },
    };
    const req = http.request(options, (res) => {
      let raw = "";
      res.on("data", (chunk) => (raw += chunk));
      res.on("end", () => {
        let parsed = null;
        try {
          parsed = raw ? JSON.parse(raw) : null;
        } catch (e) {
          /* no body, e.g. 204 */
        }
        resolve({ status: res.statusCode, body: parsed });
      });
    });
    req.on("error", reject);
    if (data) req.write(data);
    req.end();
  });
}

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ ${message}`);
    passed++;
  } else {
    console.log(`  ❌ ${message}`);
    failed++;
  }
}

async function run() {
  console.log("Running smoke tests against", BASE, "\n");

  console.log("GET /api/tasks");
  let res = await request("GET", "/api/tasks");
  assert(res.status === 200, "returns 200 OK");
  assert(Array.isArray(res.body.data), "returns an array of tasks");

  console.log("\nPOST /api/tasks (valid)");
  res = await request("POST", "/api/tasks", { title: "Write tests" });
  assert(res.status === 201, "returns 201 Created");
  const createdId = res.body.data.id;

  console.log("\nPOST /api/tasks (invalid - missing title)");
  res = await request("POST", "/api/tasks", { description: "no title" });
  assert(res.status === 400, "returns 400 Bad Request");

  console.log("\nGET /api/tasks/:id (existing)");
  res = await request("GET", `/api/tasks/${createdId}`);
  assert(res.status === 200, "returns 200 OK");

  console.log("\nGET /api/tasks/:id (non-existent)");
  res = await request("GET", "/api/tasks/999999");
  assert(res.status === 404, "returns 404 Not Found");

  console.log("\nPUT /api/tasks/:id");
  res = await request("PUT", `/api/tasks/${createdId}`, { completed: true });
  assert(res.status === 200, "returns 200 OK");
  assert(res.body.data.completed === true, "task marked completed");

  console.log("\nDELETE /api/tasks/:id");
  res = await request("DELETE", `/api/tasks/${createdId}`);
  assert(res.status === 204, "returns 204 No Content");

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch((err) => {
  console.error("Could not connect to server. Did you run `npm start` first?");
  console.error(err.message);
  process.exit(1);
});
