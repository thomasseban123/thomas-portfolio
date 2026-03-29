import { useEffect, useState } from 'react'
import profilePhoto from './assets/profile.jpg'
import './App.css'

const sections = ['home', 'skills', 'experience', 'projects', 'education', 'contact']

const skillGroups = [
  {
    title: 'Frontend and Product UI',
    description: 'Building responsive interfaces with clean structure and strong visual hierarchy.',
    items: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    title: 'Backend and Delivery',
    description: 'Working across APIs, containers, automation, and practical deployment workflows.',
    items: ['Node.js', 'Express', 'SQL', 'Docker', 'CI/CD', 'Git'],
  },
  {
    title: 'IT Support and Systems',
    description: 'Supporting users, environments, and business systems with a troubleshooting mindset.',
    items: ['Windows', 'macOS', 'Linux', 'Microsoft 365', 'Active Directory', 'Networking'],
  },
  {
    title: 'Data and Analysis',
    description: 'Turning raw information into clear reports and useful technical insight.',
    items: ['Python', 'Power BI', 'Excel', 'Wireshark', 'TCP/IP', 'Automation'],
  },
]

const experienceItems = [
  {
    role: 'IT Support and Software Development Intern',
    company: 'Protexium Security GmbH',
    period: 'Feb 2026 - Present',
    location: 'Wendelstein, Bavaria, Germany',
    summary:
      'Supporting internal systems while contributing directly to the customer onboarding platform used by the business.',
    points: [
      'Provide first-level IT support for hardware, software, and network-related issues.',
      'Manage user accounts and permissions across Microsoft 365 and Active Directory workflows.',
      'Contribute to software development for the company onboarding platform.',
      'Work with the team on debugging, UI improvements, and application performance fixes.',
    ],
  },
  {
    role: 'IT Support and Software Development Intern',
    company: 'Fleming Embedded Software Solutions',
    period: 'Dec 2020 - Jun 2021',
    location: 'Kerala, India',
    summary:
      'Worked across developer environment setup, support operations, and networking-oriented problem solving.',
    points: [
      'Delivered IT support for system configuration, software setup, and environment troubleshooting.',
      'Configured Python, SQL, and networking tools for engineering workflows.',
      'Diagnosed connectivity issues using Wireshark, logs, and repeatable support processes.',
    ],
  },
]

const projects = [
  {
    title: 'Full Stack User Management App',
    category: 'Web Platform',
    description:
      'A full stack app with React, Express, and SQLite focused on user operations, Dockerized delivery, and practical CI/CD workflow integration.',
    tech: ['React', 'Express', 'SQLite', 'Docker', 'CI/CD'],
  },
  {
    title: 'Automotive Communication System',
    category: 'Networking Simulation',
    description:
      'A client-server communication system simulating automotive network behavior using SOME/IP protocol, tested and validated with Wireshark.',
    tech: ['Python', 'Networking', 'Wireshark', 'Protocol Analysis'],
  },
  {
    title: 'End-to-End Data Analytics Pipeline',
    category: 'Analytics',
    description:
      'A data workflow covering acquisition, cleanup, transformation, analysis, and visualization with reporting focused on business readability.',
    tech: ['Python', 'SQL', 'Power BI', 'Reporting'],
  },
]

const educationItems = [
  {
    degree: 'M.Sc. Applied Computer Science',
    institution: 'Technische Hochschule Deggendorf',
    period: 'Mar 2024 - Present',
    location: 'Bavaria, Germany',
  },
  {
    degree: 'B.E. Computer Science',
    institution: 'Loyola Institute of Technology and Science, Anna University',
    period: 'Jul 2017 - Aug 2021',
    location: 'Chennai, India',
  },
]

const profileStats = [
  { label: 'Focus', value: 'Full Stack + IT Support' },
  { label: 'Base', value: 'Germany' },
  { label: 'Current Goal', value: 'Junior Developer Roles' },
]

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
  )
}

export default function App() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      for (const id of sections) {
        const element = document.getElementById(id)
        if (!element) continue

        const rect = element.getBoundingClientRect()
        if (rect.top <= 140 && rect.bottom >= 160) {
          setActive(id)
          break
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="site-shell">
      <div className="site-aura site-aura-left" />
      <div className="site-aura site-aura-right" />

      <header className="topbar">
        <button className="brandmark" onClick={() => scrollToSection('home')}>
          <span className="brandmark-dot" />
          <span>Thomas Sebastian</span>
        </button>

        <nav className="topnav" aria-label="Primary">
          {sections.map((section) => (
            <button
              key={section}
              className={active === section ? 'nav-link is-active' : 'nav-link'}
              onClick={() => scrollToSection(section)}
            >
              {section}
            </button>
          ))}
        </nav>
      </header>

      <main className="page-frame">
        <section id="home" className="hero-panel section-block">
          <div className="hero-copy">
            <div className="hero-badge">Open to junior developer opportunities</div>
            <p className="hero-kicker">Portfolio 2026</p>
            <h1>
              I design and build practical digital experiences with a strong
              support and systems mindset.
            </h1>
            <p className="hero-summary">
              I am Thomas Sebastian, a developer with hands-on experience across
              full stack application work, IT support, and problem solving in real
              business environments. I focus on clean implementation, usable
              interfaces, and systems that work reliably.
            </p>

            <div className="hero-actions">
              <button className="button-primary" onClick={() => scrollToSection('projects')}>
                View projects
              </button>
              <button className="button-secondary" onClick={() => scrollToSection('contact')}>
                Contact me
              </button>
            </div>

            <div className="hero-stats">
              {profileStats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <aside className="hero-visual">
            <div className="portrait-frame">
              <div className="portrait-ring" />
              <img src={profilePhoto} alt="Thomas Sebastian" className="portrait-image" />
            </div>

            <div className="hero-note">
              <p>
                Currently pursuing an M.Sc. in Applied Computer Science while
                building practical experience in product delivery, UI refinement,
                and technical support.
              </p>
            </div>
          </aside>
        </section>

        <section id="skills" className="section-block">
          <SectionHeading
            eyebrow="Capabilities"
            title="A balanced profile across product, systems, and delivery"
            copy="I work best where development quality, support thinking, and structured execution meet."
          />

          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article key={group.title} className="panel skill-card">
                <span className="card-label">{group.title}</span>
                <p className="card-copy">{group.description}</p>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span key={item} className="tag-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-block">
          <SectionHeading
            eyebrow="Experience"
            title="Hands-on work across software development and IT support"
            copy="My experience combines customer-facing technical support with direct contribution to software systems."
          />

          <div className="timeline-list">
            {experienceItems.map((item) => (
              <article key={item.role + item.company} className="panel timeline-card">
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-location">{item.location}</span>
                </div>
                <div className="timeline-content">
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <p className="timeline-summary">{item.summary}</p>
                  <ul className="detail-list">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-block">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects built with practical engineering goals"
            copy="These projects reflect how I approach usability, architecture, and technical problem solving."
          />

          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="panel project-card">
                <div className="project-header">
                  <span className="project-category">{project.category}</span>
                  <div className="project-line" />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section-block section-split">
          <SectionHeading
            eyebrow="Education"
            title="Academic foundation aligned with applied software work"
            copy="My academic path supports my interest in practical systems, software engineering, and continuous improvement."
          />

          <div className="education-list">
            {educationItems.map((item) => (
              <article key={item.degree} className="panel education-card">
                <h3>{item.degree}</h3>
                <p className="education-school">{item.institution}</p>
                <div className="education-meta">
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section-block">
          <div className="contact-panel panel">
            <SectionHeading
              eyebrow="Contact"
              title="Let’s connect for developer or IT-oriented opportunities"
              copy="I am open to roles where I can contribute through development, troubleshooting, support, and structured execution."
            />

            <div className="contact-actions">
              <a className="button-primary" href="mailto:thomassebastian104@gmail.com">
                Send email
              </a>
              <a
                className="button-secondary"
                href="https://www.linkedin.com/in/thomas-sebastian-11712321a"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="button-ghost"
                href="https://github.com/thomasseban123"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer-bar">
        <span>Built with React and Vite</span>
        <span>Thomas Sebastian © 2026</span>
      </footer>
    </div>
  )
}