const userSockets = new Map();

let ioInstance = null;

function setIO(io) {
  ioInstance = io;
}

function registerSocket(userId, socketId) {
  userSockets.set(String(userId), socketId);
}

function unregisterSocket(socketId) {
  for (const [userId, mappedSocketId] of userSockets.entries()) {
    if (mappedSocketId === socketId) {
      userSockets.delete(userId);
      break;
    }
  }
}

function emitReminder(userId, reminderPayload) {
  const socketId = userSockets.get(String(userId));

  if (!socketId || !ioInstance) {
    return false;
  }

  ioInstance.to(socketId).emit("reminder", reminderPayload);
  return true;
}

module.exports = {
  emitReminder,
  registerSocket,
  setIO,
  unregisterSocket
};
