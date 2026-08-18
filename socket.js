const jwt = require('jsonwebtoken')
const Message = require('./models/Message')

function initSocket(io) {
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token
    if (!token) return next(new Error('No token'))
    try {
      socket.user = jwt.verify(token, process.env.JWT_SECRET)
      next()
    } catch {
      next(new Error('Invalid token'))
    }
  })

  function broadcastPresence(bookingId) {
    const room = io.sockets.adapter.rooms.get(bookingId)
    const roles = new Set()
    if (room) {
      room.forEach((socketId) => {
        const s = io.sockets.sockets.get(socketId)
        if (s?.user?.role) roles.add(s.user.role)
      })
    }
    io.to(bookingId).emit('presence-update', { roles: [...roles] })
  }

  io.on('connection', (socket) => {
    socket.on('join-room', (bookingId) => {
      socket.join(bookingId)
      broadcastPresence(bookingId)
    })

    socket.on('send-message', async ({ bookingId, content }) => {
      if (!content?.trim()) return
      try {
        const message = await Message.create({
          booking: bookingId,
          sender: socket.user.id,
          senderRole: socket.user.role,
          content: content.trim(),
        })
        io.to(bookingId).emit('new-message', {
          _id: message._id,
          senderRole: message.senderRole,
          content: message.content,
          createdAt: message.createdAt,
        })
      } catch (err) {
        console.error('send-message error:', err.message)
      }
    })

    socket.on('disconnecting', () => {
      const rooms = [...socket.rooms].filter((r) => r !== socket.id)
      rooms.forEach((room) => setTimeout(() => broadcastPresence(room), 150))
    })
  })
}

module.exports = initSocket