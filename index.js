const fs = require("fs");
const path = require("path");
const https = require("https");
const express = require("express");
const WebSocket = require("ws");

const app = express();
app.use(express.static("public"));

app.get("/", (_, res) =>
  res.sendFile(path.join(__dirname, "public/game.html"))
);
app.get("/monitor", (_, res) =>
  res.sendFile(path.join(__dirname, "public/monitor.html"))
);

const server = https.createServer(
  {
    key: fs.readFileSync(path.join(__dirname, "cert", "10.10.10.84+1-key.pem")),
    cert: fs.readFileSync(path.join(__dirname, "cert", "10.10.10.84+1.pem")),
  },
  app
);

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  ws.on("message", (msg) => {
    wss.clients.forEach((c) => {
      if (c.readyState === WebSocket.OPEN) {
        c.send(msg.toString());
      }
    });
  });
});

server.listen(3000, () => {
  console.log("🔥 VR Survival running");
  console.log("🎮 VR      https://10.10.10.84:3000");
  console.log("📺 MONITOR https://10.10.10.84:3000/monitor");
});
