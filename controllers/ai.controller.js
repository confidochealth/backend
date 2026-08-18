const { getAiReply } = require('../services/ai.service')

// TEMP: AI is free right now for testing — no session/payment check.
// To bring back the ₹99/24hr paywall later, restore the AiSession check
// (kept commented below) and re-add AiSession/AiMessage saving.
exports.sendMessage = async (req, res) => {
  const reply = getAiReply([{ content: req.body.message }], req.isEmergency)
  res.json({ reply, emergency: !!req.isEmergency })
}