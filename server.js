const dotenv = require("dotenv");
dotenv.config();
const http = require("http");
const next = require("next");
const { Server } = require("socket.io");
const { setIO, registerSocket, unregisterSocket } = require("./lib/socket-store");
const { startReminderCron } = require("./lib/cron");

const port = Number(process.env.PORT) || 5000;
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev, hostname: "0.0.0.0", port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = http.createServer((req, res) => handle(req, res));

  const io = new Server(server, {
    cors: {
      origin: "*"
    }
  });

  setIO(io);

  io.on("connection", (socket) => {
    socket.on("registerUser", (userId) => {
      if (userId) {
        registerSocket(userId, socket.id);
      }
    });

    socket.on("disconnect", () => {
      unregisterSocket(socket.id);
    });
  });

  startReminderCron();

  server.listen(port, () => {
    console.log(`Med Reminder running on http://localhost:${port}`);
  });
});
