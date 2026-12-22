// 로컬 확인용 서버: node dev/server.js 후 http://localhost:5178
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const files = { "/": "index.html", "/app.js": "app.js", "/app.css": "app.css", "/icon.png": "icon.png", "/mock-claude.js": "dev/mock-claude.js" };
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png" };

http.createServer((req, res) => {
  const file = files[req.url.split("?")[0]];
  if (!file) { res.writeHead(404); return res.end(); }
  let body = fs.readFileSync(path.join(root, file), file.endsWith(".png") ? null : "utf8");
  if (file === "index.html") body = body.replace('<script src="app.js">', '<script src="mock-claude.js"></script>\n<script src="app.js">');
  res.writeHead(200, { "Content-Type": types[path.extname(file)] + "; charset=utf-8", "Cache-Control": "no-store" });
  res.end(body);
}).listen(5178, "127.0.0.1", () => console.log("http://localhost:5178"));
