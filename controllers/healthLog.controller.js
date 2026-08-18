const HealthLog = require('../models/HealthLog')

async function getOrCreateToday(userId) {
  const start = new Date(); start.setHours(0, 0, 0, 0)
  const end = new Date(); end.setHours(23, 59, 59, 999)
  let log = await HealthLog.findOne({ user: userId, date: { $gte: start, $lte: end } })
  if (!log) log = await HealthLog.create({ user: userId, date: new Date() })
  return log
}

exports.today = async (req, res) => {
  const log = await getOrCreateToday(req.user.id)
  res.json(log)
}

exports.update = async (req, res) => {
  const log = await getOrCreateToday(req.user.id)
  const { steps, sleepHours, waterGlasses } = req.body
  if (steps !== undefined) log.steps = steps
  if (sleepHours !== undefined) log.sleepHours = sleepHours
  if (waterGlasses !== undefined) log.waterGlasses = waterGlasses
  await log.save()
  res.json(log)
}