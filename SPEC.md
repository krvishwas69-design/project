# EduReach - Educational Platform for Rural Students

## 1. Project Overview

**Project Name:** EduReach  
**Type:** Educational Web Application  
**Core Functionality:** A comprehensive learning platform providing study materials, AI-powered tutoring, career guidance, and PYQs for students in rural areas preparing for Class 10th, 12th, and KCET exams.  
**Target Users:** Rural students lacking access to quality schools, colleges, and study materials.

---

## 2. UI/UX Specification

### Layout Structure

**Header:**
- Logo (left): "EduReach" with graduation cap icon
- Navigation (center): Home, Study Materials, AI Tutor, Career Guidance, PYQs
- Language Selector (right): Dropdown for Hindi, English, Kannada, Tamil, Telugu
- Dark/Light mode toggle

**Hero Section:**
- Large headline with animated text
- Subheadline describing the mission
- CTA buttons: "Start Learning Free" and "Watch Demo"
- Illustration of student with books

**Content Sections:**
- Subject cards grid (Physics, Chemistry, Math, Biology, Commerce, Arts)
- Feature highlights (AI Chatbot, Study Materials, Career Guidance, PYQs)
- Testimonial carousel
- Stats counter (Students, Resources, Success Stories)

**Footer:**
- Quick links, Contact info, Social media, Copyright

### Responsive Breakpoints
- Mobile: < 768px (single column, hamburger menu)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (full layout)

### Visual Design

**Color Palette:**
- Primary: `#2563EB` (Royal Blue - trust, education)
- Secondary: `#10B981` (Emerald Green - growth, success)
- Accent: `#F59E0B` (Amber - energy, optimism)
- Background Light: `#F8FAFC`
- Background Dark: `#0F172A`
- Text Primary: `#1E293B`
- Text Secondary: `#64748B`

**Typography:**
- Headings: "Poppins", sans-serif (700 weight)
- Body: "Inter", sans-serif (400, 500 weight)
- Sizes: H1: 48px, H2: 36px, H3: 24px, Body: 16px

**Spacing System:**
- Base unit: 8px
- Section padding: 80px vertical
- Card padding: 24px
- Gap: 24px

**Visual Effects:**
- Cards: 8px border-radius, subtle shadow on hover
- Buttons: 6px border-radius, scale(1.02) on hover
- Page transitions: fade-in 0.3s ease
- Floating elements for visual interest

### Components

**Navigation Bar:**
- Sticky on scroll with backdrop blur
- Active state: underline with primary color

**Subject Cards:**
- Icon, title, description, "Explore" button
- Hover: lift effect with shadow

**AI Chatbot Widget:**
- Floating button (bottom-right)
- Chat window: message bubbles, input field, language selector
- Typing indicator, quick question suggestions

**Study Material Cards:**
- Thumbnail, subject name, class (10th/12th), format (PDF/Video)
- Download/View buttons

**PYQ Section:**
- Year filter, subject filter
- Question cards with "Solve" button
- Timer for mock tests

**Career Guidance Cards:**
- Career path illustration
- Description, eligibility, colleges list
- "Know More" expandable section

---

## 3. Functionality Specification

### Core Features

**1. Home Page**
- Animated hero section
- Subject quick-access grid
- Feature highlights
- Student testimonials
- Statistics display

**2. Study Materials**
- Filter by: Class (10th, 12th), Subject, Format (PDF, Video, Notes)
- Search functionality
- Downloadable resources
- Video lecture integration (placeholder)

**3. AI Multilingual Chatbot**
- Language selection: Hindi, English, Kannada, Tamil, Telugu
- Topic explanation in simple language
- Quick question buttons
- Conversation history
- Typing animation

**4. Career Guidance**
- Career paths: Engineering, Medicine, Commerce, Arts, Law, Agriculture
- Eligibility criteria
- Top colleges information
- Salary expectations
- Future scope

**5. PYQs (Previous Year Questions)**
- Filter by: Subject, Year, Exam (10th, 12th, KCET)
- Mock test mode with timer
- Answer key toggle
- Score calculation

**6. KCET Preparation**
- Specific section for KCET exam
- Topic-wise questions
- Rank predictor (placeholder)
- Important formulas cheat sheet

### User Interactions
- Smooth scroll navigation
- Form validation for contact
- Chatbot open/close animation
- Filter apply with instant feedback
- Download button with progress indicator

### Data Handling
- Local storage for chat history
- Session storage for preferences
- Mock data for study materials and PYQs

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Header displays correctly with all navigation items
- [ ] Hero section animates on load
- [ ] Subject cards display in responsive grid
- [ ] Chatbot opens and closes smoothly
- [ ] All sections are properly spaced
- [ ] Dark mode toggle works correctly
- [ ] Mobile menu functions properly

### Functional Checkpoints
- [ ] Language selector changes chatbot language
- [ ] Study materials filter works
- [ ] Chatbot responds to queries
- [ ] PYQ filters apply correctly
- [ ] Career guidance sections expand
- [ ] All buttons have hover states
- [ ] Page loads without console errors

---

## 5. Technical Stack

- **Framework:** React with Vite
- **Styling:** CSS Modules / Tailwind CSS
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **State:** React useState/useContext
- **Chatbot:** Custom implementation with mock responses