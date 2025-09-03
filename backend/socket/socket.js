// import http from "http";
// import { Server } from "socket.io";
// import express from "express"; // ✅ correct
// import cors from "cors";
// import cookieParser from "cookie-parser";

// const app = express();
// const server = http.createServer(app);

// const io = new Server(server, {
//     cors: {
//         origin: ['http://localhost:3000'],
//         methods: ["GET", "POST"],
//     },
// });

// export const getReceiverSocketId = (receiverId) => {
//     return userSocketMap[receiverId];
// }
// // Socket.IO user map
// const userSocketMap = {};

// io.on('connection', (socket) => {
//     console.log("User connected:", socket.id);

//     const userId = socket.handshake.query.userId;
//     if (userId !== undefined){
//         userSocketMap[userId] = socket.id;
//     }

//     io.emit("getOnlineUsers", Object.keys(userSocketMap));

//     socket.on("disconnect", () => {
//         console.log("User disconnected:", socket.id);
//         delete userSocketMap[userId];
//         io.emit("getOnlineUsers", Object.keys(userSocketMap));
//     });
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

