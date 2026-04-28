import { useState, useEffect } from 'react'
import { 
  GraduationCap, Menu, X, Sun, Moon, ChevronRight, 
  BookOpen, MessageCircle, Target, TrendingUp, Users,
  Play, Download, Search, Send, Bot, Sparkles,
  Calculator, FlaskConical, Atom, Leaf, Briefcase, Palette,
  ArrowRight, Clock, Award, BookMarked, MapPin
} from 'lucide-react'

const API_URL = 'http://localhost:5000/api'

// Fetch data from API
const useApiData = (endpoint, defaultValue = []) => {
  const [data, setData] = useState(defaultValue)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_URL}/${endpoint}`)
        if (!response.ok) throw new Error('Failed to fetch')
        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(err.message)
        // Use default data on error
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [endpoint])

  return { data, loading, error }
}

// Chatbot Responses Database
const chatbotResponses = {
  english: {
    physics: "Physics is the study of matter, energy, and their interactions. Key topics for Class 10th & 12th include: Motion, Force, Work & Energy, Light, Electricity, and Magnetism. Would you like me to explain any specific topic in detail?",
    chemistry: "Chemistry studies matter and its transformations. For Class 10th: Chemical Reactions, Acids & Bases, Metals & Non-metals. For Class 12th: Physical Chemistry, Organic Chemistry, Inorganic Chemistry. Which topic interests you?",
    mathematics: "Mathematics is the language of numbers. Key topics: Algebra (Quadratic Equations), Geometry (Circles, Triangles), Trigonometry, Calculus (Limits, Derivatives). Math requires practice - solve problems daily!",
    biology: "Biology is the study of living organisms. Class 10th: Life Processes, Control & Coordination, Heredity. Class 12th: Cell Structure, Genetics, Ecology, Human Physiology. Want to learn about any specific biological concept?",
    kcet: "KCET (Karnataka Common Entrance Test) is for engineering admissions in Karnataka. It covers Physics, Chemistry, Math from 1st & 2nd PUC. Focus on Karnataka Board syllabus. Mock tests are crucial for success!",
    career: "Great career options after 12th: Engineering (JEE), Medicine (NEET), Commerce (CA, B.Com), Arts (Design, Journalism). Choose based on your interests and strengths. Career guidance is available 24/7!",
    default: "I'm your AI study assistant! I can help you with: 📚 Subject explanations 📝 PYQs 💡 Career guidance 🎯 KCET preparation. What would you like to learn today?"
  },
  hindi: {
    physics: "भौतिकी पदार्थ, ऊर्जा और उनकी अंतःक्रियाओं का अध्ययन है। कक्षा 10वीं और 12वीं के लिए मुख्य विषय: गति, बल, कार्य और ऊर्जा, प्रकाश, विद्युत। क्या आप किसी विशेष विषय की व्याख्या चाहते हैं?",
    chemistry: "रसायन विज्ञान पदार्थ और उसके रूपांतरणों का अध्ययन है। कक्षा 10वीं: रासायनिक अभिक्रियाएं, अम्ल और क्षार। कक्षा 12वीं: भौतिक रसायन, कार्बनिक रसायन। आप किस विषय में रुचि रखते हैं?",
    mathematics: "गणित संख्याओं की भाषा है। मुख्य विषय: बीजगणित, ज्यामिति, त्रिकोणमिति। गणित में अभ्यास की आवश्यकता है!",
    biology: "जीव विज्ञान जीवित जीवों का अध्ययन है। कक्षा 10वीं: जीवन प्रक्रियाएं। कक्षा 12वीं: कोशिका संरचना, आनुवंशिकता।",
    kcet: "KCET (कर्नाटक सामान्य प्रवेश परीक्षा) कर्नाटक में इंजीनियरिंग के लिए है। यह Physics, Chemistry, Math को कवर करती है।",
    career: "12वीं के बाद बेहतरीन करियर विकल्प: इंजीनियरिंग, मेडिसिन, कॉमर्स, आर्ट्स। अपनी रुचि के अनुसार चुनें।",
    default: "मैं आपका AI अध्ययन सहायक हूं! मैं आपकी मदद कर सकता हूं: 📚 विषय व्याख्या 📝 PYQs 💡 करियर मार्गदर्शन 🎯 KCET तैयारी। आज आप क्या सीखना चाहते हैं?"
  },
  kannada: {
    physics: "ಭೌತಶಾಸ್ತ್ರವು ವಸ್ತು, ಶಕ್ತಿ ಮತ್ತು ಅವುಗಳ ಸಂವಹನಗಳ ಅಧ್ಯಯನವಾಗಿದೆ. 10ನೇ ಮತ್ತು 12ನೇ ತರಗತಿಗೆ: ಚಲನೆ, ಬಲ, ಕಾರ್ಯ ಮತ್ತು ಶಕ್ತಿ, ಬೆಳಕು, ವಿದ್ಯುತ್.",
    chemistry: "ರಸಾಯನಶಾಸ್ತ್ರವು ವಸ್ತು ಮತ್ತು ಅದರ ಪರಿವರ್ತನೆಗಳ ಅಧ್ಯಯನವಾಗಿದೆ. 10ನೇ: ರಾಸಾಯನಿಕ ಪ್ರತಿಕ್ರಿಯೆಗಳು. 12ನೇ: ಭೌತಿಕ ರಸಾಯನಶಾಸ್ತ್ರ.",
    mathematics: "ಗಣಿತವು ಸಂಖ್ಯೆಗಳ ಭಾಷೆಯಾಗಿದೆ. ಮುಖ್ಯ ವಿಷಯಗಳು: ಬೀಜಗಣಿತ, ಜ್ಯಾಮಿತಿ, ತ್ರಿಕೋನಮಿತಿ.",
    biology: "ಜೀವಶಾಸ್ತ್ರವು ಜೀವಿಗಳ ಅಧ್ಯಯನವಾಗಿದೆ. 10ನೇ: ಜೀವನ ಪ್ರಕ್ರಿಯೆಗಳು. 12ನೇ: ಕೋಶ ರಚನೆ, ತಳಿವಿದ್ಯೆ.",
    kcet: "KCET ಕರ್ನಾಟಕದಲ್ಲಿ ಇಂಜಿನಿಯರಿಂಗ್ ಸೇರುವ ಪ್ರವೇಶ ಪರೀಕ್ಷೆಯಾಗಿದೆ. ಇದು ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ, ಗಣಿತವನ್ನು ಒಳಗೊಂಡಿದೆ.",
    career: "12ನೇ ತರಗತಿಯ ನಂತರ ಉತ್ತಮ ವೃತ್ತಿ ಆಯ್ಕೆಗಳು: ಇಂಜಿನಿಯರಿಂಗ್, ವೈದ್ಯಕೀಯ, ವಾಣಿಜ್ಯ, ಕಲೆ.",
    default: "ನಾನು ನಿಮ್ಮ AI ಅಧ್ಯಯನ ಸಹಾಯಕನಾಗಿದ್ದೇನೆ! ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ: 📚 ವಿಷಯ ವಿವರಣೆ 📝 PYQs 💡 ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ 🎯 KCET ತಯಾರಿ."
  },
  tamil: {
    physics: "இயற்பியல் பொருள், ஆற்றல் மற்றும் அவற்றின் தொடர்புகளைப் படிக்கும் துறை. 10ம், 12ம் வகுப்புகளுக்கு: இயக்கம், விசை, வேலை, ஒளி, மின்சாரம்.",
    chemistry: "வேதியல் பொருள்கள் மற்றும் அவற்றின் மாற்றங்களைப் படிக்கும் துறை. 10ம்: வேதி வினைகள். 12ம்: இயல் வேதியல்.",
    mathematics: "கணிதம் எண்களின் மொழி ஆகும். முக்கிய பாடங்கள்: இயற்கணிதம், வடிவவியல், முக்கோணவியல்.",
    biology: "உயிரியல் உயிரினங்களைப் படிக்கும் துறை. 10ம்: வாழ்க்கை செயல்முறைகள். 12ம்: செல் அமைப்பு, மரபு.",
    kcet: "KCET கர்நாடகாவில் பொறியியல் சேர்க்கைக்கான நுழைவு தேர்வு ஆகும். இது இயற்பியல், வேதியல், கணிதத்தை உள்ளடக்கியது.",
    career: "12ம் பிறகு சிறந்த தொழில் வாய்ப்புகள்: பொறியியல், மருத்துவம், வணிகம், கலை.",
    default: "நான் உங்கள் AI படிப்பு உதவியாளன்! நான் உதவலாம: 📚 பாடம் விளக்கம் 📝 PYQs 💡 தொழில் வழிகாட்டல் 🎯 KCET தயாரிப்பு."
  },
  telugu: {
    physics: "భౌతికశాస్త్రం పదార్థం, శక్తి మరియు వాటి పరస్పర చర్యల అధ్యయనం. 10, 12 తరగతులకు: చలనం, బలం, పని, వెలుతురు, విద్యుత్.",
    chemistry: "రసాయనశాస్త్రం పదార్థం మరియు దాని మార్పుల అధ్యయనం. 10: రసాయన చర్యలు. 12: భౌతిక రసాయనశాస్త్రం.",
    mathematics: "గణితం సంఖ్యల భాష. ముఖ్య విషయాలు: బీజ గణితం, జ్యామితి, త్రికోణమితి.",
    biology: "జీవశాస్త్రం జీవుల అధ్యయనం. 10: జీవ ప్రక్రియలు. 12: కణ నిర్మాణం, జన్యుశాస్త్రం.",
    kcet: "KCET కర్ణాటకలో ఇంజనీరింగ్‌కు ప్రవేశ పరీక్ష. ఇది భౌతికశాస్త్రం, రసాయనశాస్త్రం, గణితాన్ని కలుపుతుంది.",
    career: "12 తర్వాత మంచి కెరీర్ ఎంపికలు: ఇంజనీరింగ్, వైద్యం, commerce, arts.",
    default: "నేను మీ AI చదువు సహాయకుడн! నేను సహాయం చేయగల: 📚 విషయ వివరణ 📝 PYQs 💡 కెరీర్ మార్గదర్శనం 🎯 KCET సిద్ధత."
  }
}

// Study Materials Data
const studyMaterials = [
  { id: 1, subject: 'Physics', class: '10th', title: 'Light and Refraction', format: 'PDF', chapters: 5 },
  { id: 2, subject: 'Chemistry', class: '10th', title: 'Chemical Reactions', format: 'PDF', chapters: 4 },
  { id: 3, subject: 'Mathematics', class: '10th', title: 'Quadratic Equations', format: 'Video', chapters: 8 },
  { id: 4, subject: 'Physics', class: '12th', title: 'Electrostatics', format: 'PDF', chapters: 6 },
  { id: 5, subject: 'Chemistry', class: '12th', title: 'Organic Chemistry', format: 'Video', chapters: 10 },
  { id: 6, subject: 'Mathematics', class: '12th', title: 'Calculus Fundamentals', format: 'PDF', chapters: 7 },
  { id: 7, subject: 'Physics', class: 'KCET', title: 'Mechanics MCQs', format: 'PDF', chapters: 12 },
  { id: 8, subject: 'Chemistry', class: 'KCET', title: 'Physical Chemistry', format: 'Video', chapters: 8 },
  { id: 9, subject: 'Mathematics', class: 'KCET', title: 'Algebra MCQs', format: 'PDF', chapters: 15 },
]

// PYQs Data
const pyqs = [
  { id: 1, year: 2024, subject: 'Physics', question: 'A car accelerates from rest with constant acceleration. What is its velocity after traveling 100m if acceleration is 2 m/s²?', options: ['10 m/s', '20 m/s', '15 m/s', '25 m/s'], correct: 1 },
  { id: 2, year: 2024, subject: 'Chemistry', question: 'What is the pH of a neutral solution at 25°C?', options: ['0', '7', '14', '1'], correct: 1 },
  { id: 3, year: 2024, subject: 'Mathematics', question: 'If sin θ = 1/2, then θ equals?', options: ['30°', '45°', '60°', '90°'], correct: 0 },
  { id: 4, year: 2023, subject: 'Physics', question: 'The SI unit of electric current is?', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], correct: 1 },
  { id: 5, year: 2023, subject: 'Chemistry', question: 'Which element has the highest electronegativity?', options: ['F', 'Cl', 'Br', 'I'], correct: 0 },
  { id: 6, year: 2023, subject: 'Mathematics', question: 'The derivative of x² is?', options: ['x', '2x', 'x²', '2'], correct: 1 },
]

// Career Data
const careers = [
  {
    id: 1,
    title: 'Engineering',
    icon: Calculator,
    color: '#2563EB',
    description: 'Design and build solutions for real-world problems',
    eligibility: 'Passed 12th with Physics, Chemistry, Mathematics',
    colleges: 'IIT, NIT, BITS Pilani, RVCE, PES University',
    salary: '₹4-20 LPA',
    scope: 'Software, Civil, Mechanical, Electrical, Data Science'
  },
  {
    id: 2,
    title: 'Medicine',
    icon: Leaf,
    color: '#10B981',
    description: 'Healthcare and medical research',
    eligibility: 'Passed 12th with Physics, Chemistry, Biology',
    colleges: 'AIIMS, Manipal, St. Johns, MMC, BMCRI',
    salary: '₹5-25 LPA',
    scope: 'Doctor, Surgeon, Researcher, Specialist'
  },
  {
    id: 3,
    title: 'Commerce',
    icon: Briefcase,
    color: '#6366F1',
    description: 'Business, finance and accounting',
    eligibility: 'Passed 12th with Commerce or any stream',
    colleges: 'Christ University, Symbiosis, DU, IIM',
    salary: '₹3-15 LPA',
    scope: 'CA, CS, MBA, Banker, Financial Analyst'
  },
  {
    id: 4,
    title: 'Arts & Design',
    icon: Palette,
    color: '#A855F7',
    description: 'Creative and artistic careers',
    eligibility: 'Passed 12th from any stream',
    colleges: 'NID, IIT Bombay, Pearl Academy, FDDI',
    salary: '₹3-12 LPA',
    scope: 'Designer, Artist, Journalist, Content Creator'
  }
]

// Components
function Header({ darkMode, setDarkMode, currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'materials', label: 'Study Materials' },
    { id: 'chatbot', label: 'AI Tutor' },
    { id: 'career', label: 'Career Guidance' },
    { id: 'pyqs', label: 'PYQs' },
  ]

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-content">
        <a href="#" className="logo" onClick={() => setCurrentPage('home')}>
          <div className="logo-icon">
            <GraduationCap size={24} />
          </div>
          EduReach
        </a>

        <nav className="nav">
          {navItems.map(item => (
            <a 
              key={item.id} 
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <select className="language-select">
            <option>English</option>
            <option>हिंदी</option>
            <option>ಕನ್ನಡ</option>
            <option>தமிழ்</option>
            <option>తెలుగు</option>
          </select>

          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        {navItems.map(item => (
          <a 
            key={item.id} 
            onClick={() => {
              setCurrentPage(item.id)
              setMobileMenuOpen(false)
            }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>
            Quality Education for <span>Every Student</span>
          </h1>
          <p>
            Breaking barriers to education for rural students. Access study materials, 
            AI-powered tutoring, career guidance, and PYQs for Class 10th, 12th, and KCET preparation.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Start Learning Free</button>
            <button className="btn btn-secondary">
              <Play size={18} style={{ marginRight: 8, display: 'inline' }} />
              Watch Demo
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div style={{ 
            width: '100%', 
            maxWidth: '500px', 
            height: '400px', 
            background: 'linear-gradient(135deg, #2563EB 0%, #10B981 100%)',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '120px'
          }}>
            🎓
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const features = [
    { icon: Bot, title: 'AI Chatbot', desc: 'Multilingual AI tutor explaining topics in simple language' },
    { icon: BookOpen, title: 'Study Materials', desc: 'PDFs, videos, and notes for Class 10th, 12th, KCET' },
    { icon: Target, title: 'PYQs', desc: 'Previous year questions with answers and explanations' },
    { icon: TrendingUp, title: 'Career Guidance', desc: 'Expert career counseling and course recommendations' },
  ]

  return (
    <section className="features">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose EduReach?</h2>
          <p>Comprehensive learning platform designed specifically for rural students</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <feature.icon size={28} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Subjects() {
  const subjects = [
    { icon: Atom, title: 'Physics', desc: 'Mechanics, Thermodynamics, Optics', class: 'physics' },
    { icon: FlaskConical, title: 'Chemistry', desc: 'Organic, Inorganic, Physical Chemistry', class: 'chemistry' },
    { icon: Calculator, title: 'Mathematics', desc: 'Algebra, Calculus, Geometry', class: 'math' },
    { icon: Leaf, title: 'Biology', desc: 'Botany, Zoology, Human Physiology', class: 'biology' },
    { icon: Briefcase, title: 'Commerce', desc: 'Accountancy, Economics, Business', class: 'commerce' },
    { icon: Palette, title: 'Arts', desc: 'History, Political Science, Sociology', class: 'arts' },
  ]

  return (
    <section className="subjects">
      <div className="container">
        <div className="section-header">
          <h2>Explore Subjects</h2>
          <p>Comprehensive coverage of all major subjects for your exam preparation</p>
        </div>
        <div className="subjects-grid">
          {subjects.map((subject, index) => (
            <div key={index} className="subject-card">
              <div className={`subject-icon ${subject.class}`}>
                <subject.icon size={28} />
              </div>
              <div>
                <h3>{subject.title}</h3>
                <p>{subject.desc}</p>
                <a href="#" className="subject-link">
                  Explore <ChevronRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">50,000+</div>
            <div className="stat-label">Students Helped</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Study Materials</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5,000+</div>
            <div className="stat-label">PYQs Available</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100+</div>
            <div className="stat-label">Career Paths</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const testimonials = [
    { text: 'EduReach helped me access quality study materials despite living in a remote village. The AI chatbot is amazing!', author: 'Priya Sharma', role: 'KCET Aspirant' },
    { text: 'The PYQs and mock tests were crucial for my board exam preparation. Highly recommended for all students.', author: 'Rajesh Kumar', role: 'Class 12 Student' },
    { text: 'Career guidance section helped me choose the right path. The detailed information about colleges was very helpful.', author: 'Anita Patil', role: 'Class 10 Student' },
  ]

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>Student Success Stories</h2>
          <p>Hear from students who transformed their education with EduReach</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.author[0]}</div>
                <div className="author-info">
                  <h4>{testimonial.author}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#" className="logo" style={{ color: 'white' }}>
              <div className="logo-icon">
                <GraduationCap size={24} />
              </div>
              EduReach
            </a>
            <p>
              Empowering rural students with quality education, 
              accessible study materials, and AI-powered learning tools.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link"><MessageCircle size={18} /></a>
              <a href="#" className="social-link"><BookMarked size={18} /></a>
              <a href="#" className="social-link"><Users size={18} /></a>
            </div>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Study Materials</a></li>
              <li><a href="#">AI Tutor</a></li>
              <li><a href="#">Career Guidance</a></li>
              <li><a href="#">PYQs</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Subjects</h4>
            <ul>
              <li><a href="#">Physics</a></li>
              <li><a href="#">Chemistry</a></li>
              <li><a href="#">Mathematics</a></li>
              <li><a href="#">Biology</a></li>
              <li><a href="#">Commerce</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <ul>
              <li><a href="#">support@edureach.in</a></li>
              <li><a href="#">+91 98765 43210</a></li>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 EduReach. All rights reserved. Made with ❤️ for rural students</p>
        </div>
      </div>
    </footer>
  )
}

function Chatbot({ isOpen, setIsOpen, language, setLanguage }) {
  const [messages, setMessages] = useState([
    { type: 'bot', text: chatbotResponses[language]?.default || chatbotResponses.english.default }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const quickQuestions = [
    'Explain Physics',
    'Explain Chemistry',
    'KCET Preparation',
    'Career Options'
  ]

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { type: 'user', text: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      let response = chatbotResponses[language]?.default || chatbotResponses.english.default
      
      const lowerInput = input.toLowerCase()
      if (lowerInput.includes('physics')) response = chatbotResponses[language]?.physics || chatbotResponses.english.physics
      else if (lowerInput.includes('chemistry')) response = chatbotResponses[language]?.chemistry || chatbotResponses.english.chemistry
      else if (lowerInput.includes('math')) response = chatbotResponses[language]?.mathematics || chatbotResponses.english.mathematics
      else if (lowerInput.includes('biology')) response = chatbotResponses[language]?.biology || chatbotResponses.english.biology
      else if (lowerInput.includes('kcet')) response = chatbotResponses[language]?.kcet || chatbotResponses.english.kcet
      else if (lowerInput.includes('career')) response = chatbotResponses[language]?.career || chatbotResponses.english.career

      setMessages(prev => [...prev, { type: 'bot', text: response }])
    }, 1500)
  }

  const handleQuickQuestion = (question) => {
    setInput(question)
    setTimeout(() => handleSend(), 100)
  }

  if (!isOpen) return null

  return (
    <div className="chatbot-window">
      <div className="chatbot-header">
        <h3>
          <Sparkles size={20} />
          AI Study Tutor
        </h3>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <select 
            className="language-selector" 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ background: 'white', color: '#1E293B' }}
          >
            <option value="english">English</option>
            <option value="hindi">हिंदी</option>
            <option value="kannada">ಕನ್ನಡ</option>
            <option value="tamil">தமிழ்</option>
            <option value="telugu">తెలుగు</option>
          </select>
          <button onClick={() => setIsOpen(false)} style={{ background: 'none', color: 'white' }}>
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.type}`}>
            <div className="message-bubble">{msg.text}</div>
          </div>
        ))}
        {isTyping && (
          <div className="message bot">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: '0 20px' }}>
        <div className="quick-questions">
          {quickQuestions.map((q, i) => (
            <button 
              key={i} 
              className="quick-question-btn"
              onClick={() => handleQuickQuestion(q)}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="chatbot-input">
        <input 
          type="text" 
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend}>
          <Send size={18} />
        </button>
      </div>
    </div>
  )
}

function StudyMaterials() {
  const [filterClass, setFilterClass] = useState('all')
  const [filterSubject, setFilterSubject] = useState('all')
  const { data: materials, loading } = useApiData('materials', studyMaterials)

  const filteredMaterials = (materials.length > 0 ? materials : studyMaterials).filter(m => {
    if (filterClass !== 'all' && m.class !== filterClass) return false
    if (filterSubject !== 'all' && m.subject !== filterSubject) return false
    return true
  })

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Study Materials</h1>
          <p>Access comprehensive study resources for Class 10th, 12th, and KCET preparation</p>
        </div>
      </div>

      <div className="filters">
        <div className="container">
          <div className="filter-group">
            <select className="filter-select" value={filterClass} onChange={(e) => setFilterClass(e.target.value)}>
              <option value="all">All Classes</option>
              <option value="10th">Class 10th</option>
              <option value="12th">Class 12th</option>
              <option value="KCET">KCET</option>
            </select>
            <select className="filter-select" value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
              <option value="all">All Subjects</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Biology">Biology</option>
            </select>
            <div style={{ position: 'relative', flex: 1 }}>
              <input 
                type="text" 
                placeholder="Search materials..." 
                style={{ 
                  width: '100%', 
                  padding: '10px 16px 10px 40px', 
                  border: '1px solid #E2E8F0', 
                  borderRadius: '8px' 
                }}
              />
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '48px' }}>Loading materials...</div>
        ) : (
          <div className="materials-grid">
            {filteredMaterials.map(material => (
              <div key={material._id || material.id} className="material-card">
                <div className="material-thumbnail">
                  {material.format === 'Video' ? <Play size={48} /> : <BookOpen size={48} />}
                </div>
                <div className="material-content">
                  <span className="material-tag">{material.class} • {material.subject}</span>
                  <h3>{material.title}</h3>
                  <p>{material.chapters} Chapters</p>
                  <div className="material-actions">
                    <button className="btn btn-primary btn-sm">
                      <Download size={16} style={{ marginRight: '4px' }} />
                      Download
                    </button>
                    <button className="btn btn-secondary btn-sm">
                      <Play size={16} style={{ marginRight: '4px' }} />
                      Preview
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function CareerGuidance() {
  const { data: careersData, loading } = useApiData('careers', careers)
  const careerList = careersData.length > 0 ? careersData : careers

  // Map string icons to components
  const iconMap = { Calculator, Leaf, Briefcase, Palette }

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Career Guidance</h1>
          <p>Explore career paths and make informed decisions about your future</p>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 0' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '48px' }}>Loading careers...</div>
        ) : (
          <div className="career-grid">
            {careerList.map(career => {
              const IconComponent = iconMap[career.icon] || Calculator
              return (
                <div key={career._id || career.id} className="career-card">
                  <div className="career-icon" style={{ background: `${career.color}20`, color: career.color }}>
                    <IconComponent size={32} />
                  </div>
                  <h3>{career.title}</h3>
                  <p>{career.description}</p>
                  
                  <div className="career-details">
                    <div className="career-detail-item">
                      <Award size={20} />
                      <div>
                        <h4>Eligibility</h4>
                        <p>{career.eligibility}</p>
                      </div>
                    </div>
                    <div className="career-detail-item">
                      <MapPin size={20} />
                      <div>
                        <h4>Top Colleges</h4>
                        <p>{career.colleges}</p>
                      </div>
                    </div>
                    <div className="career-detail-item">
                      <TrendingUp size={20} />
                      <div>
                        <h4>Salary Range</h4>
                        <p>{career.salary}</p>
                      </div>
                    </div>
                    <div className="career-detail-item">
                      <ArrowRight size={20} />
                      <div>
                        <h4>Career Scope</h4>
                        <p>{career.scope}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function PYQs() {
  const [filterYear, setFilterYear] = useState('all')
  const [filterSubject, setFilterSubject] = useState('all')
  const { data: pyqsData, loading } = useApiData('pyqs', pyqs)
  const pyqsList = pyqsData.length > 0 ? pyqsData : pyqs

  const filteredPYQs = pyqsList.filter(pyq => {
    if (filterYear !== 'all' && pyq.year.toString() !== filterYear) return false
    if (filterSubject !== 'all' && pyq.subject !== filterSubject) return false
    return true
  })

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Previous Year Questions</h1>
          <p>Practice with authentic PYQs for Class 10th, 12th, and KCET exams</p>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 0' }}>
        <div className="pyq-filters">
          <select className="filter-select" value={filterYear} onChange={(e) => setFilterYear(e.target.value)}>
            <option value="all">All Years</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
          </select>
          <select className="filter-select" value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
            <option value="all">All Subjects</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Mathematics">Mathematics</option>
          </select>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '48px' }}>Loading PYQs...</div>
        ) : (
          filteredPYQs.map(pyq => (
            <div key={pyq._id || pyq.id} className="pyq-card">
              <div className="pyq-header">
                <span className="pyq-year">{pyq.year}</span>
                <span className="pyq-subject">{pyq.subject}</span>
              </div>
              <p className="pyq-question">{pyq.question}</p>
              <div className="pyq-options">
                {pyq.options.map((option, index) => (
                  <div key={index} className="pyq-option">
                    {option}
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function AITutor() {
  const [language, setLanguage] = useState('english')
  const [messages, setMessages] = useState([
    { type: 'bot', text: chatbotResponses[language]?.default || chatbotResponses.english.default }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { type: 'user', text: input }
    setMessages(prev => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      let response = chatbotResponses[language]?.default || chatbotResponses.english.default
      
      const lowerInput = currentInput.toLowerCase()
      if (lowerInput.includes('physics')) response = chatbotResponses[language]?.physics || chatbotResponses.english.physics
      else if (lowerInput.includes('chemistry')) response = chatbotResponses[language]?.chemistry || chatbotResponses.english.chemistry
      else if (lowerInput.includes('math')) response = chatbotResponses[language]?.mathematics || chatbotResponses.english.mathematics
      else if (lowerInput.includes('biology')) response = chatbotResponses[language]?.biology || chatbotResponses.english.biology
      else if (lowerInput.includes('kcet')) response = chatbotResponses[language]?.kcet || chatbotResponses.english.kcet
      else if (lowerInput.includes('career')) response = chatbotResponses[language]?.career || chatbotResponses.english.career

      setMessages(prev => [...prev, { type: 'bot', text: response }])
    }, 1500)
  }

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>AI Study Tutor</h1>
          <p>Your personal multilingual AI tutor available 24/7</p>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 0', maxWidth: '800px' }}>
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '24px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ marginBottom: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <select 
              className="filter-select" 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="english">English</option>
              <option value="hindi">हिंदी (Hindi)</option>
              <option value="kannada">ಕನ್ನಡ (Kannada)</option>
              <option value="tamil">தமிழ் (Tamil)</option>
              <option value="telugu">తెలుగు (Telugu)</option>
            </select>
          </div>

          <div style={{ 
            maxHeight: '400px', 
            overflowY: 'auto', 
            marginBottom: '24px',
            padding: '16px',
            background: '#F8FAFC',
            borderRadius: '8px'
          }}>
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.type}`} style={{ marginBottom: '16px' }}>
                <div className="message-bubble" style={{ maxWidth: '90%' }}>{msg.text}</div>
              </div>
            ))}
            {isTyping && (
              <div className="message bot">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <input 
              type="text" 
              placeholder="Ask your doubt..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              style={{
                flex: 1,
                padding: '14px 20px',
                border: '1px solid #E2E8F0',
                borderRadius: '24px',
                fontSize: '16px',
                outline: 'none'
              }}
            />
            <button 
              onClick={handleSend}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: '#2563EB',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Main App
function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [chatbotOpen, setChatbotOpen] = useState(false)
  const [chatbotLanguage, setChatbotLanguage] = useState('english')

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }, [darkMode])

  const renderPage = () => {
    switch (currentPage) {
      case 'materials':
        return <StudyMaterials />
      case 'career':
        return <CareerGuidance />
      case 'pyqs':
        return <PYQs />
      case 'chatbot':
        return <AITutor />
      default:
        return (
          <>
            <Hero />
            <Features />
            <Subjects />
            <Stats />
            <Testimonials />
          </>
        )
    }
  }

  return (
    <div className="app">
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      
      {renderPage()}
      
      <Footer />

      <button 
        className="chatbot-toggle" 
        onClick={() => setChatbotOpen(!chatbotOpen)}
        style={{ 
          position: 'fixed', 
          bottom: '24px', 
          right: '24px',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: '#2563EB',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          cursor: 'pointer',
          border: 'none',
          zIndex: 1000
        }}
      >
        {chatbotOpen ? <X size={28} /> : <Bot size={28} />}
      </button>

      <Chatbot 
        isOpen={chatbotOpen} 
        setIsOpen={setChatbotOpen}
        language={chatbotLanguage}
        setLanguage={setChatbotLanguage}
      />
    </div>
  )
}

export default App