import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import './App.css'

const tickerData = [
  { symbol: 'AI', value: '+12.4%', label: 'Ethical Automation' },
  { symbol: 'EDTECH', value: '+8.1%', label: 'Student Success' },
  { symbol: 'FINTECH', value: '+15.0%', label: 'Insight Systems' },
  { symbol: 'STRAT', value: 'Tracking', label: 'Strategy in Motion' },
]

const experience = [
  {
    title: 'Intern · RG Lectures',
    period: 'Aug 2022 - Present · Remote',
    summary:
      'Scaled digital operations for India’s largest CA foundation platform, architected site enhancements, and designed pricing simulations that improved conversion velocity.',
    highlights: [
      'Redesigned program funnels and structured execution timelines for ops teams.',
      'Built escalation playbooks to resolve student tech issues within hours instead of days.',
      'Partnered with leadership on roadmap reviews, translating engineering levers into business KPIs.',
    ],
  },
  {
    title: 'Developer · All World Gayatri Pariwar',
    period: 'May 2024 - Jul 2024 · Remote',
    summary:
      'Delivered an Audio Book Recording Management System leveraging MERN skills to streamline content capture for a global spiritual community.',
    highlights: [
      'Implemented contributor dashboards and automated quality flags.',
      'Showcased ability to lead concept-to-deploy cycles inside lean teams.',
    ],
  },
]

const projects = [
  {
    name: 'Pehchan · Copyrighted',
    theme: 'Public Safety AI',
    description:
      'Face-matching intelligence that helps agencies identify persons of interest from videos. Managed the full R&D playbook—from ideation and model design to ethics review.',
    impact: ['Recognized for real-world deployment readiness', 'Balances AI accuracy with safeguards'],
  },
  {
    name: 'AI for Youth · AQI Sentinel',
    theme: 'Climate + Fin Insights',
    description:
      'Dell–Intel mentored solution forecasting AQI trends, coupling ML models with behavioral nudges.',
    impact: ['Transforms data into actionable recommendations', 'Cultivates civic awareness through tech'],
  },
  {
    name: 'ExposeAI · Deepfake Radar',
    theme: 'Media Literacy',
    description:
      'Lightweight CNN-LSTM suite that spots manipulated video artifacts. Introduced explainable AI (Grad-CAM heatmaps) to defend trust online.',
    impact: ['Bridges AI research rigor with product polish', 'Champions responsible innovation'],
  },
]

const leadership = [
  {
    role: 'Co-Founder & CEO, CodeAI Club · KJSIT',
    period: 'Nov 2023 - May 2025',
    details:
      'Built a 120+ student community, partnered with industry mentors, and choreographed hackathons that fused engineering excellence with business storytelling.',
  },
  {
    role: 'Jt. Treasurer, IETE Committee · KJSIT',
    period: 'Jun 2023 - Mar 2024',
    details:
      'Orchestrated transparent budgeting, sponsorship decks, and risk buffers for student-led conferences.',
  },
]

const achievements = [
  'Invited by Microsoft Azure leadership to deliver a CloudML masterclass for the national developer community.',
  'Paper on Bayesian energy consumption modeling (ICETCI 2025) and research comparing music recommendation systems (Grenze Journal 2025).',
  'Directed a 24-hour national-level hackathon as CEO of CodeAI, closing sponsor contracts end-to-end.',
]

const skills = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'PHP'] },
  { label: 'Stacks', items: ['MERN', 'REST APIs', 'Node workflows'] },
  { label: 'Data & Analytics', items: ['Power BI', 'MATLAB', 'SQL', 'Data Pipelines'] },
  { label: 'Tools', items: ['VS Code', 'Excel modeling', 'PowerPoint narrative design', 'AWS Cloud'] },
]

const analytics = [
  { title: 'Operational Alpha', data: '+32%', detail: 'Uptime gained for RG Lectures support workflows.' },
  { title: 'Product Velocity', data: '6 wks', detail: 'Average concept-to-prototype window for side projects.' },
  { title: 'Community Capital', data: '₹18L', detail: 'Sponsorship value negotiated for CodeAI initiatives.' },
]

const futurePlan = [
  {
    title: 'Engineer the Core',
    text: 'Keep building resilient AI systems that make operations measurable and auditable.',
  },
  {
    title: 'Quantify Impact',
    text: 'Translate technical outputs into revenue, retention, and regulatory insights.',
  },
  {
    title: 'Lead with Empathy',
    text: 'Grow multi-disciplinary teams where engineering, product, and finance work in sync.',
  },
]

const heroPhoto =
  'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=800&q=80'

const personaMetrics = [
  { title: 'Projects', value: '18+', detail: 'AI, Analytics & Ops' },
  { title: 'Capital Raised', value: '₹18L', detail: 'Student-led initiatives' },
  { title: 'Advisory Slots', value: 'Open', detail: 'Product strategy · 2025' },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [formErrors, setFormErrors] = useState({})
  const [formStatus, setFormStatus] = useState({ loading: false, success: null, error: null })
  const [menuOpen, setMenuOpen] = useState(false)

  const validateForm = () => {
    const errors = {}
    if (!formData.name.trim()) errors.name = 'Please share your name.'
    if (!formData.email.trim()) {
      errors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Enter a valid email address.'
    }
    if (!formData.subject.trim()) errors.subject = 'Let me know the topic.'
    if (formData.message.trim().length < 20) errors.message = 'Message should be at least 20 characters.'
    return errors
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const errors = validateForm()
    if (Object.keys(errors).length) {
      setFormErrors(errors)
      setFormStatus({ loading: false, success: null, error: 'Fix the highlighted fields.' })
      return
    }
    setFormErrors({})
    setFormStatus({ loading: true, success: null, error: null })
    try {
      const payload = new FormData()
      Object.entries(formData).forEach(([key, value]) => payload.append(key, value))
      const response = await fetch('https://formspree.io/f/mrbjbkok', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      setFormStatus({ loading: false, success: 'Message delivered. I’ll reply soon.', error: null })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setFormStatus({
        loading: false,
        success: null,
        error: 'Something went wrong. Please try again or email directly.',
      })
    }
  }

  return (
    <div className="app-shell">
      <div className="finance-grid" />
      <nav className="top-nav">
        <div className="brand">
          <span className="dot" />
          <p>Harsh Doshi</p>
        </div>
        <button className="nav-toggle" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle navigation">
          <span />
          <span />
          <span />
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['signals', 'experience', 'projects', 'leadership'].map((section) => (
            <ScrollLink
              key={section}
              to={section}
              smooth
              duration={600}
              offset={-80}
              onClick={() => setMenuOpen(false)}
            >
              {section === 'signals'
                ? 'Insights'
                : section === 'experience'
                ? 'Experience'
                : section === 'projects'
                ? 'Projects'
                : 'Leadership'}
            </ScrollLink>
          ))}
          <ScrollLink
            to="contact"
            smooth
            duration={600}
            offset={-60}
            className="nav-btn"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </ScrollLink>
        </div>
      </nav>

      <motion.header className="hero" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
        <div className="hero-copy">
          <p className="tag">AI Engineer · Product Strategy Enthusiast</p>
          <h1>Harsh Doshi</h1>
          <p className="subtitle">
            I build AI-first products for education, public safety, and sustainability—and narrate the insights in a way
            that founders, investors, and students can act on.
          </p>
          <div className="hero-cta">
            <ScrollLink className="primary-btn" to="projects" smooth duration={600} offset={-70}>
              View Work
            </ScrollLink>
            <a className="secondary-btn" href="mailto:harsh12hdoshi@gmail.com">
              Email Me
            </a>
          </div>
          <div className="hero-meta">
            <div>
              <p className="hero-label">Education</p>
              <p>B.Tech Computer Engineering · University of Mumbai · CGPA 8.2</p>
            </div>
            <div>
              <p className="hero-label">Focus Areas</p>
              <p>Technology strategy, analytics consulting, ethical AI for capital markets.</p>
            </div>
          </div>
        </div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="portrait-frame">
            <img src={heroPhoto} alt="Harsh Doshi headshot" />
            <div className="portrait-badge">
              <p>Currently Engineering</p>
              <strong>AI + Strategy</strong>
            </div>
          </div>
          <div className="portrait-metrics">
            {personaMetrics.map((metric) => (
              <div key={metric.title} className="portrait-metric">
                <p className="metric-label">{metric.title}</p>
                <p className="metric-value">{metric.value}</p>
                <p className="metric-detail">{metric.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.header>

      <div className="ticker">
        <div className="ticker-track">
          {tickerData.concat(tickerData).map((item, index) => (
            <span className="ticker-item" key={`${item.symbol}-${index}`}>
              <span className="symbol">{item.symbol}</span>
              <span className="value">{item.value}</span>
              <span className="label">{item.label}</span>
            </span>
          ))}
        </div>
      </div>

      <motion.section
        id="signals"
        className="section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="section-header">
          <p className="kicker">Market Signals</p>
          <h2>Engineering alpha with business clarity.</h2>
        </div>
        <div className="grid analytics">
          {analytics.map((item) => (
            <article key={item.title} className="glass-card">
              <p className="metric-title">{item.title}</p>
              <p className="metric-value">{item.data}</p>
              <p className="metric-detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="experience"
        className="section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="section-header">
          <p className="kicker">Career Ledger</p>
          <h2>Experience, tuned like a trading desk.</h2>
        </div>
        <div className="experience">
          {experience.map((role) => (
            <article key={role.title} className="experience-card glass-card">
              <div className="experience-head">
                <h3>{role.title}</h3>
                <p>{role.period}</p>
              </div>
              <p className="experience-summary">{role.summary}</p>
              <ul>
                {role.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="projects"
        className="section alt"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="section-header">
          <p className="kicker">Project Portfolio</p>
          <h2>From AI labs to mission-ready products.</h2>
        </div>
        <div className="grid projects">
          {projects.map((project) => (
            <article key={project.name} className="project-card glass-card">
              <div className="chip">{project.theme}</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul>
                {project.impact.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="leadership"
        className="section leadership"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="section-header">
          <p className="kicker">Leadership & Publications</p>
          <h2>Communities built. Research published. Stories told.</h2>
        </div>
        <div className="grid dual">
          <div className="stack">
            {leadership.map((item) => (
              <article key={item.role} className="leader-card glass-card">
                <h3>{item.role}</h3>
                <p className="leader-period">{item.period}</p>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
          <div className="stack achievements glass-card">
            <h3>Spotlight Moves</h3>
            <ul>
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="section skills"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="section-header">
          <p className="kicker">Skill Capital</p>
          <h2>Balanced portfolio across tech, analytics, and storytelling.</h2>
        </div>
        <div className="grid skill-grid">
          {skills.map((group) => (
            <article key={group.label} className="skill-card glass-card">
              <p className="skill-label">{group.label}</p>
              <div className="skill-items">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="section future"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="section-header">
          <p className="kicker">Strategy Outlook</p>
          <h2>Engineering intuition, business-grade execution.</h2>
        </div>
        <div className="grid future-grid">
          {futurePlan.map((plan) => (
            <article key={plan.title} className="future-card glass-card">
              <h3>{plan.title}</h3>
              <p>{plan.text}</p>
            </article>
          ))}
        </div>
        <div id="contact" className="contact-panel glass-card">
          <div className="contact-copy">
            <h3>Let’s talk capital, code, or community.</h3>
            <p>
              Share the brief and I will respond with next steps within 48 hours. Prefer typing your own email? Reach me
              at{' '}
              <a href="mailto:harsh12hdoshi@gmail.com" className="inline-link">
                harsh12hdoshi@gmail.com
              </a>
              .
            </p>
            <div className="contact-tags">
              <span>Product Strategy</span>
              <span>AI Implementation</span>
              <span>Innovation Talks</span>
              <span>Student Programs</span>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>Name *</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                aria-invalid={Boolean(formErrors.name)}
              />
              {formErrors.name && <small>{formErrors.name}</small>}
            </label>
            <label>
              <span>Email *</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                aria-invalid={Boolean(formErrors.email)}
              />
              {formErrors.email && <small>{formErrors.email}</small>}
            </label>
            <label>
              <span>Subject *</span>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                aria-invalid={Boolean(formErrors.subject)}
              />
              {formErrors.subject && <small>{formErrors.subject}</small>}
            </label>
            <label>
              <span>Message *</span>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
                aria-invalid={Boolean(formErrors.message)}
              />
              {formErrors.message && <small>{formErrors.message}</small>}
            </label>
            <button className="primary-btn submit-btn" type="submit" disabled={formStatus.loading}>
              {formStatus.loading ? 'Sending…' : 'Send Message'}
            </button>
            {formStatus.success && <p className="form-success">{formStatus.success}</p>}
            {formStatus.error && !formErrors.message && <p className="form-error">{formStatus.error}</p>}
          </form>
        </div>
      </motion.section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Harsh Doshi · Building ethical AI and future business value.</p>
        <div className="footer-links">
          <a href="mailto:harsh12hdoshi@gmail.com">Email</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
