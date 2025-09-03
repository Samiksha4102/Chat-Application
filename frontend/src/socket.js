// socket.js
import { io } from "socket.io-client";

let socket = null;

export const initSocket = (userId) => {
  if (!socket) {
    socket = io("http://localhost:8000", { query: { userId } });
  }
  return socket;
};

export const getSocket = () => socket;

export const closeSocket = () => {
  socket?.close();
  socket = null;
};


