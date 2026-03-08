import { createServer } from "http";
import { createBareServer } from "@tomphttp/bare-server-node";
import wisp from "wisp-server-node";
import express from "express";
import { fileURLToPath } from "url";
import { join, dirname } from "path";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const { uvPath } = require("@titaniumnetwork-dev/ultraviolet");

const app = express();
const bareServer = createBareServer("/bare/");

// Serve our custom UV config first (correct paths)
app.get("/uv/uv.config.js", (req, res) => {
  res.setHeader("Content-Type", "application/javascript");
  res.send(`self.__uv$config = {
    prefix: "/uv/service/",
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: "/uv/uv.handler.js",
    client: "/uv/uv.client.js",
    bundle: "/uv/uv.bundle.js",
    config: "/uv/uv.config.js",
    sw: "/uv/uv.sw.js",
  };`);
});

app.use("/uv/", express.static(uvPath));
app.use(express.static(join(__dirname, "static")));
app.get("*", (req, res) => {
  res.sendFile(join(__dirname, "static", "index.html"));
});

const server = createServer();

server.on("request", (req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

server.on("upgrade", (req, socket, head) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeUpgrade(req, socket, head);
  } else if (req.url.endsWith("/wisp/")) {
    wisp.routeRequest(req, socket, head);
  } else {
    socket.end();
  }
});

server.on("listening", () => {
  console.log(`\n🚀 Flex Browser running on port ${PORT}\n`);
});

server.listen(PORT, "0.0.0.0");
