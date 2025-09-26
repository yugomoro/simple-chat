const path = require("path");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// 静的ファイルを配信 (public ディレクトリ)
app.use(express.static(path.join(__dirname, "public")));

// Socket.IO
io.on("connection", (socket) => {
  // クライアントから受け取ったメッセージを全員にブロードキャスト
  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
