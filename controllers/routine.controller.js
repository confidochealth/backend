const Routine = require('../models/Routine')

const DEFAULT_ITEMS = [
  { time: '07:00 AM', title: 'Morning hydration', detail: 'Drink a glass of water on waking up', type: 'Wellness' },
  { time: '08:00 AM', title: 'Breakfast', detail: 'Balanced meal with protein and fibre', type: 'Nutrition' },
  { time: '01:00 PM', title: 'Lunch', detail: 'Half plate vegetables, quarter protein, quarter grains', type: 'Nutrition' },
  { time: '06:00 PM', title: 'Evening walk', detail: '20-30 minutes brisk walk', type: 'Movement' },
  { time: '10:30 PM', title: 'Wind down', detail: 'No screens, dim lights before bed', type: 'Sleep' },
]

exports.today = async (req, res) => {
  try {
    const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(); endOfDay.setHours(23, 59, 59, 999)

    let routine = await Routine.findOne({
      user: req.user.id,
      date: { $gte: startOfDay, $lte: endOfDay },
    })

    if (!routine) {
      routine = await Routine.create({
        user: req.user.id,
        date: new Date(),
        items: DEFAULT_ITEMS,
      })
    }

    res.json(routine)
  } catch (err) {
    console.error('Routine today error:', err.message)
    res.status(500).json({ message: err.message })
  }
}

exports.toggleItem = async (req, res) => {
  try {
    const { routineId, itemId } = req.params
    const routine = await Routine.findOne({ _id: routineId, user: req.user.id })
    if (!routine) return res.status(404).json({ message: 'Routine not found' })

    const item = routine.items.id(itemId)
    if (!item) return res.status(404).json({ message: 'Item not found' })

    item.done = !item.done
    await routine.save()
    res.json(routine)
  } catch (err) {
    console.error('Routine toggle error:', err.message)
    res.status(500).json({ message: err.message })
  }
}