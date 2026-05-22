const http = require("node:http");
const path = require("node:path");
const serveStatic = require("./utils/serveStatic.js");
const { handlePost } = require("./handlers/routeHandlers.js");

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/purchases") {
    return await handlePost(req, res);
  }

  if (!req.url.startsWith("/api")) {
    return await serveStatic(req, res, __dirname);
  }
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`server started on PORT:${PORT}`);
});
