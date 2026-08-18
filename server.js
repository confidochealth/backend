require('dotenv').config()
const http = require('http')
const { Server } = require('socket.io')
const app = require('./app')
const connectDB = require('./config/db')
const initSocket = require('./socket')

connectDB()

const server = http.createServer(app)

const ALLOWED_ORIGINS = [
  'https://frontend-qn7r.vercel.app',
  'http://localhost:3000',
]

const io = new Server(server, {
  cors: {
    origin: ALLOWED_ORIGINS,
    credentials: true,
  },
})

initSocket(io)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => console.log(`Confidoc backend running on port ${PORT}`))