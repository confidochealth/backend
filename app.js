const express = require('express')
const cors = require('cors')
const { errorHandler } = require('./middleware/errorHandler')

const app = express()

const ALLOWED_ORIGINS = [
  'https://frontend-qn7r.vercel.app',
  'http://localhost:3000',
]

app.use(cors({
  origin: ALLOWED_ORIGINS,
  credentials: true,
}))
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.use('/api/auth', require('./routes/auth.routes'))
app.use('/api/user', require('./routes/user.routes'))
app.use('/api/ai', require('./routes/ai.routes'))
app.use('/api/doctors', require('./routes/doctor.routes'))
app.use('/api/bookings', require('./routes/booking.routes'))
app.use('/api/payments', require('./routes/payment.routes'))
app.use('/api/routine', require('./routes/routine.routes'))
app.use('/api/medicines', require('./routes/medicine.routes'))
app.use('/api/admin', require('./routes/admin.routes'))
app.use('/api/blogs', require('./routes/blog.routes'))
app.use('/api/health-log', require('./routes/healthLog.routes'))
app.use('/api/messages', require('./routes/message.routes'))

app.use(errorHandler)

module.exports = app