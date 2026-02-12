const express = require("express");
const http = require("http"); // beacause socket.io needs to work with http server
const { Server } = require("socket.io"); // to create a socket.io server

const app = express();
const server = http.createServer(app);
const io = new Server(server); // create a socket.io server and pass the http server to it

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);
  socket.on("chatMessage", (message) => {
    io.emit("chatMessage", message); // sent the message to all connected clients
  });
}); // listen for connection event and log when a user connects

app.use(express.static("public")); // to serve static files from the public folder

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html"); // send the index.html file when the root route is accessed
});

server.listen(3000, () => {
  console.log("Server is running on port http://localhost:3000");
});
