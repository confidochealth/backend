require('dotenv').config()
const http = require('http')
const { Server } = require('socket.io')
const app = require('./app')
const connectDB = require('./config/db')
const initSocket = require('./socket')

connectDB()

const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: '*' },
})

initSocket(io)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => console.log(`Confidoc backend running on port ${PORT}`))