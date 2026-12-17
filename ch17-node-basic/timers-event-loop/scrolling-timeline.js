import http from "node:http";
import fs from "node:fs";
import { WebSocketServer, WebSocket } from "ws";

// static page
const handler = (req, res) => {
  fs.readFile(new URL("./drawline.html", import.meta.url), (err, data) => {
    if (err) {
      res.writeHead(500);
      return res.end("Error loading drawline.html");
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
};

http
  .createServer(handler)
  .listen(8124, () => console.log("http://localhost:8124"));

// websocket
const wss = new WebSocketServer({ port: 8001 });

wss.on("connection", (conn) => {
  console.log("connected");
  conn.on("close", () => console.log("Connection closed"));
});

// data timer
wss.on("listening", () => {
  setInterval(() => {
    const counter = Math.floor(Math.random() * 100) + 1;

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        console.log(`sending ${counter}`);
        client.send(JSON.stringify({ counter }));
      }
    });
  }, 3000);
});
