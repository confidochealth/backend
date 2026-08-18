// No external AI API used — pure keyword-matching responses.
// Swap this for a real API (Gemini/Anthropic) later without touching
// any other file — ai.controller.js only calls getAiReply().

const RESPONSES = [
  {
    keywords: ['sleep', 'neend', 'insomnia', 'tired'],
    reply: "Good sleep starts with consistency. Try sleeping and waking at the same time daily, avoid screens 30 minutes before bed, and keep your room cool and dark. If sleeplessness continues for more than 2 weeks, it's worth talking to a doctor.",
  },
  {
    keywords: ['stress', 'anxiety', 'anxious', 'tension'],
    reply: "For stress, try box breathing: inhale for 4 counts, hold for 4, exhale for 4, hold for 4. Repeat 5 times. Regular short walks and limiting caffeine can also help. If it's affecting your daily life, please consider speaking with a doctor.",
  },
  {
    keywords: ['diet', 'nutrition', 'food', 'khana', 'weight'],
    reply: "A balanced plate is a good starting point: half vegetables, a quarter protein (dal, eggs, chicken), a quarter whole grains. Stay hydrated and avoid heavily processed food. For a personalised diet plan, a doctor consultation would help.",
  },
  {
    keywords: ['fever', 'bukhar', 'cold', 'cough', 'khansi'],
    reply: "For a mild fever or cold: rest, stay hydrated, and monitor your temperature. If fever crosses 102°F, lasts more than 3 days, or you have breathing difficulty, please book a doctor consultation right away.",
  },
  {
    keywords: ['exercise', 'workout', 'gym', 'fitness'],
    reply: "Start with 20-30 minutes of brisk walking or light activity daily if you're new to exercise. Consistency matters more than intensity. Always warm up first, and increase difficulty gradually over weeks.",
  },
  {
    keywords: ['headache', 'sar dard', 'migraine'],
    reply: "For occasional headaches: stay hydrated, rest in a dim quiet room, and check if you've had enough sleep and food. If headaches are frequent, severe, or sudden, please consult a doctor promptly.",
  },
  {
    keywords: ['period', 'menstrual', 'cramps'],
    reply: "For period cramps: a warm compress on the lower abdomen, gentle stretching, and staying hydrated can help. If pain is severe or cycles are very irregular, a doctor consultation is recommended.",
  },
]

const EMERGENCY_REPLY = "This may need urgent medical attention. Please contact local emergency services or visit the nearest hospital right away. This is not something to wait on."

const FALLBACK_REPLY = "Thanks for sharing that. For general wellness, focus on good sleep, balanced meals, regular movement, and hydration. For anything specific to your health, I'd recommend booking a quick doctor consultation so you get advice tailored to you."

function getAiReply(messages, isEmergency = false) {
  if (isEmergency) return EMERGENCY_REPLY

  const lastMessage = (messages[messages.length - 1]?.content || '').toLowerCase()

  for (const item of RESPONSES) {
    if (item.keywords.some((keyword) => lastMessage.includes(keyword))) {
      return item.reply
    }
  }

  return FALLBACK_REPLY
}

module.exports = { getAiReply }