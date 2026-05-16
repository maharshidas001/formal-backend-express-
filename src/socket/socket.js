import { Server } from "socket.io";

export const initializeSocketServer = (server) => {
  const io = new Server(server, {
    cors: {
      origin: 'http://localhost:5173',
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    const userId = socket.handshake.auth.userId;

    socket.join(userId);

    socket.on("join_conversation", (conversationId) => {
      socket.join(conversationId);
    });

    // Listen event from client
    socket.on("send_message", (data) => {
      const { message, conversationId, senderId } = data;

      socket.to(conversationId).emit('receive_message', { message, senderId });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};