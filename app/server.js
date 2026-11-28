const http = require("http");
const fs = require("fs");
const path = require("path");

const port = Number(process.env.PORT || 3000);
const posts = [
  {
    id: 1,
    username: "maya.tech",
    name: "Maya Chen",
    role: "Platform Engineer",
    content: "Shipped our new Kubernetes platform with safer rollouts and clearer observability.",
    category: "Engineering",
    likes: 24,
    comments: 5,
    createdAt: "2026-11-28T08:30:00Z"
  },
  {
    id: 2,
    username: "devpath",
    name: "Alex Rivera",
    role: "Engineering Manager",
    content: "Great team lesson: reliable delivery starts with ownership, automation, and blameless reviews.",
    category: "Leadership",
    likes: 18,
    comments: 3,
    createdAt: "2026-11-28T09:15:00Z"
  }
];

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json", ...headers });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", chunk => {
      data += chunk;
      if (data.length > 1_000_000) {
        req.destroy();
        reject(new Error("Request body is too large"));
      }
    });
    req.on("end", () => {
      if (!data) return resolve({});
      try { resolve(JSON.parse(data)); } catch { reject(new Error("Invalid JSON")); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && url.pathname === "/") {
    const html = fs.readFileSync(path.join(__dirname, "public", "index.html"), "utf8");
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(html);
  }
  if (req.method === "GET" && url.pathname === "/healthz") return send(res, 200, { status: "healthy" });
  if (req.method === "GET" && url.pathname === "/readyz") return send(res, 200, { status: "ready" });
  if (req.method === "GET" && url.pathname === "/metrics") {
    return send(res, 200,
      "# HELP futuregram_http_posts Total number of available posts\n# TYPE futuregram_http_posts gauge\nfuturegram_http_posts " + posts.length + "\n",
      { "Content-Type": "text/plain; version=0.0.4" });
  }
  if (req.method === "GET" && url.pathname === "/api/posts") return send(res, 200, posts);
  if (req.method === "POST" && url.pathname === "/api/posts") {
    try {
      const body = await readBody(req);
      if (!body.content || !body.username) return send(res, 400, { error: "username and content are required" });
      const post = {
        id: posts.length ? Math.max(...posts.map(item => item.id)) + 1 : 1,
        username: body.username,
        name: body.name || body.username,
        role: body.role || "Professional",
        content: body.content,
        category: body.category || "Technology",
        likes: 0,
        comments: 0,
        createdAt: new Date().toISOString()
      };
      posts.unshift(post);
      return send(res, 201, post);
    } catch (error) {
      return send(res, 400, { error: error.message });
    }
  }
  if (req.method === "POST" && /^\/api\/posts\/\d+\/like$/.test(url.pathname)) {
    const id = Number(url.pathname.split("/")[3]);
    const post = posts.find(item => item.id === id);
    if (!post) return send(res, 404, { error: "Post not found" });
    post.likes += 1;
    return send(res, 200, post);
  }
  return send(res, 404, { error: "Not found" });
});

if (require.main === module) {
  server.listen(port, "0.0.0.0", () => console.log(`FutureGram listening on port ${port}`));
}

module.exports = { server, posts };
