import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/edureach'

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err))

// Schemas
const studyMaterialSchema = new mongoose.Schema({
  subject: String,
  class: String,
  title: String,
  format: String,
  chapters: Number,
  description: String,
  downloadUrl: String
})

const pyqSchema = new mongoose.Schema({
  year: Number,
  subject: String,
  question: String,
  options: [String],
  correct: Number,
  explanation: String
})

const careerSchema = new mongoose.Schema({
  title: String,
  description: String,
  eligibility: String,
  colleges: String,
  salary: String,
  scope: String,
  icon: String,
  color: String
})

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  preferredLanguage: String,
  studiedMaterials: [{ type: mongoose.Schema.Types.ObjectId, ref: 'StudyMaterial' }],
  createdAt: { type: Date, default: Date.now }
})

// Models
const StudyMaterial = mongoose.model('StudyMaterial', studyMaterialSchema)
const PYQ = mongoose.model('PYQ', pyqSchema)
const Career = mongoose.model('Career', careerSchema)
const User = mongoose.model('User', userSchema)

// Routes - Study Materials
app.get('/api/materials', async (req, res) => {
  try {
    const { class: filterClass, subject } = req.query
    let query = {}
    if (filterClass && filterClass !== 'all') query.class = filterClass
    if (subject && subject !== 'all') query.subject = subject
    const materials = await StudyMaterial.find(query)
    res.json(materials)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/materials', async (req, res) => {
  try {
    const material = new StudyMaterial(req.body)
    await material.save()
    res.status(201).json(material)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Routes - PYQs
app.get('/api/pyqs', async (req, res) => {
  try {
    const { year, subject } = req.query
    let query = {}
    if (year && year !== 'all') query.year = parseInt(year)
    if (subject && subject !== 'all') query.subject = subject
    const pyqs = await PYQ.find(query)
    res.json(pyqs)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/pyqs', async (req, res) => {
  try {
    const pyq = new PYQ(req.body)
    await pyq.save()
    res.status(201).json(pyq)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Routes - Careers
app.get('/api/careers', async (req, res) => {
  try {
    const careers = await Career.find()
    res.json(careers)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/careers', async (req, res) => {
  try {
    const career = new Career(req.body)
    await career.save()
    res.status(201).json(career)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Routes - Users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().populate('studiedMaterials')
    res.json(users)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body)
    await user.save()
    res.status(201).json(user)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Seed Data Endpoint
app.post('/api/seed', async (req, res) => {
  try {
    // Clear existing data
    await StudyMaterial.deleteMany({})
    await PYQ.deleteMany({})
    await Career.deleteMany({})

    // Seed Study Materials
    await StudyMaterial.insertMany([
      { subject: 'Physics', class: '10th', title: 'Light and Refraction', format: 'PDF', chapters: 5, description: 'Complete chapter on light reflection and refraction' },
      { subject: 'Chemistry', class: '10th', title: 'Chemical Reactions', format: 'PDF', chapters: 4, description: 'Types of chemical reactions and equations' },
      { subject: 'Mathematics', class: '10th', title: 'Quadratic Equations', format: 'Video', chapters: 8, description: 'Solving quadratic equations methods' },
      { subject: 'Physics', class: '12th', title: 'Electrostatics', format: 'PDF', chapters: 6, description: 'Electric charges and fields' },
      { subject: 'Chemistry', class: '12th', title: 'Organic Chemistry', format: 'Video', chapters: 10, description: 'Hydrocarbons and their derivatives' },
      { subject: 'Mathematics', class: '12th', title: 'Calculus Fundamentals', format: 'PDF', chapters: 7, description: 'Limits and derivatives' },
      { subject: 'Physics', class: 'KCET', title: 'Mechanics MCQs', format: 'PDF', chapters: 12, description: 'Multiple choice questions on mechanics' },
      { subject: 'Chemistry', class: 'KCET', title: 'Physical Chemistry', format: 'Video', chapters: 8, description: 'Physical chemistry for entrance exam' },
      { subject: 'Mathematics', class: 'KCET', title: 'Algebra MCQs', format: 'PDF', chapters: 15, description: 'Algebra problems for KCET' },
    ])

    // Seed PYQs
    await PYQ.insertMany([
      { year: 2024, subject: 'Physics', question: 'A car accelerates from rest with constant acceleration. What is its velocity after traveling 100m if acceleration is 2 m/s²?', options: ['10 m/s', '20 m/s', '15 m/s', '25 m/s'], correct: 1, explanation: 'Using v² = u² + 2as = 0 + 2×2×100 = 400, so v = 20 m/s' },
      { year: 2024, subject: 'Chemistry', question: 'What is the pH of a neutral solution at 25°C?', options: ['0', '7', '14', '1'], correct: 1, explanation: 'Neutral solution has equal H⁺ and OH⁻ concentration, pH = 7' },
      { year: 2024, subject: 'Mathematics', question: 'If sin θ = 1/2, then θ equals?', options: ['30°', '45°', '60°', '90°'], correct: 0, explanation: 'sin 30° = 1/2' },
      { year: 2023, subject: 'Physics', question: 'The SI unit of electric current is?', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], correct: 1, explanation: 'Ampere is the SI unit of electric current' },
      { year: 2023, subject: 'Chemistry', question: 'Which element has the highest electronegativity?', options: ['F', 'Cl', 'Br', 'I'], correct: 0, explanation: 'Fluorine has the highest electronegativity (4.0)' },
      { year: 2023, subject: 'Mathematics', question: 'The derivative of x² is?', options: ['x', '2x', 'x²', '2'], correct: 1, explanation: 'd(x²)/dx = 2x' },
    ])

    // Seed Careers
    await Career.insertMany([
      { title: 'Engineering', description: 'Design and build solutions for real-world problems', eligibility: 'Passed 12th with Physics, Chemistry, Mathematics', colleges: 'IIT, NIT, BITS Pilani, RVCE, PES University', salary: '₹4-20 LPA', scope: 'Software, Civil, Mechanical, Electrical, Data Science', icon: 'Calculator', color: '#2563EB' },
      { title: 'Medicine', description: 'Healthcare and medical research', eligibility: 'Passed 12th with Physics, Chemistry, Biology', colleges: 'AIIMS, Manipal, St. Johns, MMC, BMCRI', salary: '₹5-25 LPA', scope: 'Doctor, Surgeon, Researcher, Specialist', icon: 'Leaf', color: '#10B981' },
      { title: 'Commerce', description: 'Business, finance and accounting', eligibility: 'Passed 12th with Commerce or any stream', colleges: 'Christ University, Symbiosis, DU, IIM', salary: '₹3-15 LPA', scope: 'CA, CS, MBA, Banker, Financial Analyst', icon: 'Briefcase', color: '#6366F1' },
      { title: 'Arts & Design', description: 'Creative and artistic careers', eligibility: 'Passed 12th from any stream', colleges: 'NID, IIT Bombay, Pearl Academy, FDDI', salary: '₹3-12 LPA', scope: 'Designer, Artist, Journalist, Content Creator', icon: 'Palette', color: '#A855F7' },
    ])

    res.json({ message: '✅ Database seeded successfully' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})