const test = require("node:test");
const assert = require("node:assert/strict");
const { server, posts } = require("../server");

test("serves health and readiness", async (t) => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const address = server.address();
  let response = await fetch(`http://127.0.0.1:${address.port}/healthz`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).status, "healthy");

  response = await fetch(`http://127.0.0.1:${address.port}/readyz`);
  assert.equal(response.status, 200);
});

test("creates and likes a post", async (t) => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const address = server.address();
  let response = await fetch(`http://127.0.0.1:${address.port}/api/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "tester", name: "Test User", content: "A test post", category: "Technology" })
  });
  assert.equal(response.status, 201);
  const post = await response.json();
  assert.equal(post.username, "tester");

  response = await fetch(`http://127.0.0.1:${address.port}/api/posts/${post.id}/like`, { method: "POST" });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).likes, 1);
  assert.ok(posts.length >= 3);
});
