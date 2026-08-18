// Mock OTP service. Replace with an SMS provider (MSG91, Twilio, etc.)
// when you're ready to go live — everything else stays the same.

const otpStore = new Map() // phone -> { otp, expiresAt }

function generateOtp(phone) {
  const otp = '123456' // fixed OTP for dev/testing, avoids SMS cost
  otpStore.set(phone, { otp, expiresAt: Date.now() + 5 * 60 * 1000 })
  console.log(`[DEV OTP] ${phone}: ${otp}`)
  return otp
}

function verifyOtp(phone, otp) {
  const record = otpStore.get(phone)
  if (!record) return false
  if (Date.now() > record.expiresAt) return false
  return record.otp === otp
}

module.exports = { generateOtp, verifyOtp }