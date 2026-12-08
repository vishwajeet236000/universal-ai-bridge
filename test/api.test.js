import { test, before, after } from "node:test";
import assert from "node:assert";
import { spawn } from "node:child_process";

const PORT = 3999, base = `http://localhost:${PORT}`;
let srv;
before(async () => {
  srv = spawn("node", ["server.js"], { env: { ...process.env, PORT, GEMINI_API_KEY: "test-key" } });
  await new Promise((r) => setTimeout(r, 1500));
});
after(() => srv.kill());

const form = (o) => { const f = new FormData(); for (const k in o) f.append(k, o[k]); return f; };

test("rejects request without consent", async () => {
  const r = await fetch(`${base}/api/analyze`, { method: "POST", body: form({ text: "pothole", language: "English", consent: "false" }) });
  assert.equal(r.status, 400);
});
test("rejects empty request", async () => {
  const r = await fetch(`${base}/api/analyze`, { method: "POST", body: form({ consent: "true" }) });
  assert.equal(r.status, 400);
});
test("rejects unsupported file type", async () => {
  const f = form({ text: "x", consent: "true" });
  f.append("files", new Blob(["x"], { type: "application/x-msdownload" }), "a.exe");
  const r = await fetch(`${base}/api/analyze`, { method: "POST", body: f });
  assert.equal(r.status, 400);
});
test("stats endpoint returns counts", async () => {
  const j = await (await fetch(`${base}/api/stats`)).json();
  for (const k of ["total", "active", "completed", "high_priority", "verified"]) assert.equal(typeof j[k], "number");
});
test("confirm on unknown case returns 404", async () => {
  const r = await fetch(`${base}/api/cases/nope/confirm`, { method: "POST" });
  assert.equal(r.status, 404);
});
