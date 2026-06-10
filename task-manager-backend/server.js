import http from "http";

import app from "./app.js";

import { Server } from "socket.io";

import onlineUsers from "./socket/onlineUsers.js";

import {
  initSocket,
} from "./socket/socket.js";

import {
  startTaskReminderJob,
} from "./jobs/taskReminder.job.js";

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

initSocket(io);

startTaskReminderJob();

io.on("connection", (socket) => {

  console.log(
    "Client Connected:",
    socket.id
  );


  socket.on(
    "join-project",
    (projectId) => {

      socket.join(
        `project:${projectId}`
      );

      console.log(
        `${socket.id} joined project:${projectId}`
      );

    }
  );

  socket.on("join-user", (userId) => {

    socket.userId = userId;

    socket.join(`user:${userId}`);

    if (!onlineUsers.has(userId)) {

      onlineUsers.set(
        userId,
        new Set()
      );

    }

    onlineUsers
      .get(userId)
      .add(socket.id);

    io.emit(
      "online-users-updated",
      Array.from(
        onlineUsers.keys()
      )
    );

  });
  

  socket.on("disconnect",() => {

    if (socket.userId) {

      const sockets =
        onlineUsers.get(
          socket.userId
        );

      if (sockets) {

        sockets.delete(
          socket.id
        );

        if (sockets.size === 0) {

          onlineUsers.delete(
            socket.userId
          );
        }

      }

    }

    io.emit(
      "online-users-updated",
      Array.from(
        onlineUsers.keys()
      )
    );

    console.log(
      "Client Disconnected:",
      socket.id
    );

  });

});



server.listen(PORT, () => {

  console.log(
    `Server is running on port ${PORT}`
  );

});