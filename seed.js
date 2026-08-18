require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
const Doctor = require('./models/Doctor')

// Set your own phone + password for each doctor here
const sampleDoctors = [
  {
    name: 'Dr. Ananya Rao',
    phone: '9111111111',
    password: 'doctor123',
    specialization: 'General Physician',
    experience: 8,
    fee: 799,
    bio: 'Focused on preventive care and everyday wellness.',
    rating: 4.8,
    reviewCount: 132,
  },
  {
    name: 'Dr. Rohan Mehta',
    phone: '9222222222',
    password: 'doctor123',
    specialization: 'Nutritionist',
    experience: 6,
    fee: 699,
    bio: 'Helps design sustainable, realistic diet plans.',
    rating: 4.6,
    reviewCount: 89,
  },
  {
    name: 'Dr. Kavya Nair',
    phone: '9333333333',
    password: 'doctor123',
    specialization: 'Psychologist',
    experience: 10,
    fee: 899,
    bio: 'Specialises in stress, anxiety and sleep issues, offering a safe space to talk.',
    rating: 4.9,
    reviewCount: 210,
  },
  {
    name: 'Dr. Vivaan Kapoor',
    phone: '9444444444',
    password: 'doctor123',
    specialization: 'Counselor',
    experience: 7,
    fee: 649,
    bio: 'Relationship, career and life-transition counselling.',
    rating: 4.7,
    reviewCount: 156,
  },
  {
    name: 'Dr. Meera Iyer',
    phone: '9555555555',
    password: 'doctor123',
    specialization: 'Therapist',
    experience: 12,
    fee: 899,
    bio: 'CBT-trained therapist specialising in anxiety and burnout.',
    rating: 4.9,
    reviewCount: 178,
  },
]

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('Connected to MongoDB')

  // ---- Doctors / counselors / therapists ----
  for (const doc of sampleDoctors) {
    const existingUser = await User.findOne({ phone: doc.phone })

    if (existingUser) {
      console.log(`Skipped (already exists): ${doc.name} — ${doc.phone}`)
      continue
    }

    const passwordHash = await bcrypt.hash(doc.password, 10)
    const user = await User.create({
      name: doc.name,
      phone: doc.phone,
      passwordHash,
      role: 'doctor',
    })

    await Doctor.create({
      user: user._id,
      name: doc.name,
      specialization: doc.specialization,
      experience: doc.experience,
      fee: doc.fee,
      bio: doc.bio,
      rating: doc.rating,
      reviewCount: doc.reviewCount,
      verified: true,
    })

    console.log(`Doctor added: ${doc.name} (${doc.specialization}) — login: ${doc.phone} / ${doc.password}`)
  }

  // ---- Admin account ----
  const adminPhone = '9999999999'
  const adminPassword = 'admin123'
  const adminExists = await User.findOne({ phone: adminPhone })
  if (!adminExists) {
    const passwordHash = await bcrypt.hash(adminPassword, 10)
    await User.create({ name: 'Confidoc Admin', phone: adminPhone, passwordHash, role: 'admin' })
    console.log(`Admin added — login: ${adminPhone} / ${adminPassword}`)
  } else {
    console.log(`Admin already exists — login: ${adminPhone} / ${adminPassword}`)
  }

  console.log('Seeding done')
  process.exit()
}

seed()