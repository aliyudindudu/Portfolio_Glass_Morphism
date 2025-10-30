import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">Portfolio</div>
          <ul className="nav-menu">
            <li className="nav-item">
              <a href="#home" className="nav-link">Home</a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link">About</a>
            </li>
            <li className="nav-item">
              <a href="#skills" className="nav-link">Skills</a>
            </li>
            <li className="nav-item">
              <a href="#projects" className="nav-link">Projects</a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link">Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            {/* Welcome Badge */}
            <div className="welcome-badge">
              <span className="wave-emoji">👋</span>
              <span>Welcome to my portfolio</span>
            </div>

            {/* Main Heading */}
            <h1 className="hero-title">
              Hi, I'm <span className="name-highlight">Your Name</span>
            </h1>

            {/* Subtitle */}
            <h2 className="hero-subtitle">Full Stack Developer & UI/UX Enthusiast</h2>

            {/* Description */}
            <p className="hero-description">
              I create beautiful, functional, and user-friendly websites and applications. Passionate about
              clean code, modern design, and innovative solutions.
            </p>

            {/* Action Buttons */}
            <div className="hero-buttons">
              <button className="btn btn-primary">Get in Touch</button>
              <button className="btn btn-secondary">View Projects</button>
            </div>

            {/* Social Links */}
            <div className="social-links">
              <a href="#" className="social-link" aria-label="GitHub">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Email">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.91L12 10.09l9.455-6.269h.909c.904 0 1.636.732 1.636 1.636z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="scroll-indicator">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
          </svg>
        </div>
      </main>

      {/* About Me Section */}
      <section id="about" className="about-section">
        <div className="about-container">
          <h2 className="section-title">About Me</h2>
          
          {/* Top Cards Row */}
          <div className="about-cards-row">
            <div className="about-card">
              <h3 className="card-title">My Story</h3>
              <p className="card-description">
                I'm a passionate developer with a love for creating digital experiences that 
                make a difference. With years of experience in web development, I've worked 
                on various projects ranging from small business websites to large-scale 
                applications.
              </p>
              <p className="card-description">
                My journey in tech started with curiosity and has evolved into a career 
                dedicated to building innovative solutions. I believe in continuous learning and 
                staying updated with the latest technologies and design trends.
              </p>
            </div>

            <div className="about-card">
              <h3 className="card-title">What I Do</h3>
              <p className="card-description">
                I specialize in full-stack development, creating responsive and dynamic web 
                applications. From concept to deployment, I handle every aspect of the 
                development process.
              </p>
              <ul className="skills-list">
                <li>Frontend Development (React, Next.js, TypeScript)</li>
                <li>Backend Development (Node.js, APIs)</li>
                <li>UI/UX Design & Implementation</li>
                <li>Database Design & Management</li>
              </ul>
            </div>
          </div>

          {/* Bottom Cards Row */}
          <div className="features-row">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
                </svg>
              </div>
              <h4 className="feature-title">Clean Code</h4>
              <p className="feature-description">
                Writing maintainable and scalable code following best practices
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h4 className="feature-title">Modern Design</h4>
              <p className="feature-description">
                Creating beautiful interfaces with attention to detail
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2.05v3.03c3.39.49 6 3.39 6 6.92 0 .9-.18 1.75-.48 2.54l2.6 1.53c.56-1.24.88-2.62.88-4.07 0-5.18-3.95-9.45-9-9.95zM12 19c-3.87 0-7-3.13-7-7 0-3.53 2.61-6.43 6-6.92V2.05c-5.06.5-9 4.76-9 9.95 0 5.52 4.47 10 9.99 10 3.31 0 6.24-1.61 8.06-4.09l-2.6-1.53C16.17 17.98 14.21 19 12 19z"/>
                </svg>
              </div>
              <h4 className="feature-title">Fast Performance</h4>
              <p className="feature-description">
                Optimizing for speed and user experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise Section */}
      <section className="skills-section">
        <div className="container">
          <h2 className="section-title">Skills & Expertise</h2>
          
          <div className="skills-grid">
            {/* Frontend Skills */}
            <div className="skill-category">
              <h3 className="category-title">Frontend</h3>
              <div className="skills-list">
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">React</span>
                    <span className="skill-percentage">90%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="90"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">TypeScript</span>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="85"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">Tailwind CSS</span>
                    <span className="skill-percentage">95%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="95"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">Next.js</span>
                    <span className="skill-percentage">80%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="80"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Backend Skills */}
            <div className="skill-category">
              <h3 className="category-title">Backend</h3>
              <div className="skills-list">
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">Node.js</span>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="85"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">Express</span>
                    <span className="skill-percentage">80%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="80"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">PostgreSQL</span>
                    <span className="skill-percentage">75%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="75"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">MongoDB</span>
                    <span className="skill-percentage">70%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="70"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tools & Others Skills */}
            <div className="skill-category">
              <h3 className="category-title">Tools & Others</h3>
              <div className="skills-list">
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">Git & GitHub</span>
                    <span className="skill-percentage">90%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="90"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">Figma</span>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="85"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">Docker</span>
                    <span className="skill-percentage">70%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="70"></div>
                  </div>
                </div>
                
                <div className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">AWS</span>
                    <span className="skill-percentage">65%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" data-width="65"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="projects-section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          
          <div className="projects-grid">
            {/* E-Commerce Platform */}
            <div className="project-card">
              <div className="project-image">
                <svg viewBox="0 0 400 200" className="placeholder-image">
                  <defs>
                    <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1a1a1a" />
                      <stop offset="100%" stopColor="#2d2d2d" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="200" fill="url(#bg1)" />
                  <rect x="20" y="20" width="120" height="80" rx="8" fill="#333" />
                  <rect x="160" y="30" width="200" height="8" rx="4" fill="#555" />
                  <rect x="160" y="50" width="150" height="6" rx="3" fill="#444" />
                  <rect x="160" y="70" width="180" height="6" rx="3" fill="#444" />
                  <circle cx="50" cy="140" r="15" fill="#4CAF50" />
                  <rect x="80" y="130" width="60" height="20" rx="10" fill="#2196F3" />
                </svg>
              </div>
              <div className="project-content">
                <h3 className="project-title">E-Commerce Platform</h3>
                <p className="project-description">
                  A full-featured e-commerce platform with payment integration, product management, and user authentication.
                </p>
                <div className="tech-stack">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">MongoDB</span>
                  <span className="tech-tag">Stripe</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-code">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
                    </svg>
                    Code
                  </button>
                  <button className="btn-demo">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                    </svg>
                    Demo
                  </button>
                </div>
              </div>
            </div>

            {/* Task Management App */}
            <div className="project-card">
              <div className="project-image">
                <svg viewBox="0 0 400 200" className="placeholder-image">
                  <defs>
                    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1e3a8a" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                    <linearGradient id="circle1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="200" fill="url(#bg2)" />
                  <circle cx="120" cy="80" r="40" fill="url(#circle1)" opacity="0.7" />
                  <circle cx="280" cy="120" r="30" fill="url(#circle1)" opacity="0.5" />
                  <circle cx="200" cy="60" r="25" fill="url(#circle1)" opacity="0.6" />
                </svg>
              </div>
              <div className="project-content">
                <h3 className="project-title">Task Management App</h3>
                <p className="project-description">
                  A collaborative task management application with real-time updates, team features, and analytics dashboard.
                </p>
                <div className="tech-stack">
                  <span className="tech-tag">Next.js</span>
                  <span className="tech-tag">TypeScript</span>
                  <span className="tech-tag">PostgreSQL</span>
                  <span className="tech-tag">Tailwind</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-code">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
                    </svg>
                    Code
                  </button>
                  <button className="btn-demo">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                    </svg>
                    Demo
                  </button>
                </div>
              </div>
            </div>

            {/* Portfolio Website */}
            <div className="project-card">
              <div className="project-image">
                <svg viewBox="0 0 400 200" className="placeholder-image">
                  <defs>
                    <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#065f46" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="200" fill="url(#bg3)" />
                  <rect x="30" y="40" width="340" height="120" rx="12" fill="rgba(255,255,255,0.1)" />
                  <rect x="50" y="60" width="80" height="6" rx="3" fill="rgba(255,255,255,0.7)" />
                  <rect x="50" y="75" width="120" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
                  <rect x="50" y="90" width="100" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
                  <rect x="280" y="60" width="60" height="30" rx="15" fill="rgba(255,255,255,0.2)" />
                </svg>
              </div>
              <div className="project-content">
                <h3 className="project-title">Portfolio Website</h3>
                <p className="project-description">
                  A modern and responsive portfolio website showcasing projects and skills with smooth animations.
                </p>
                <div className="tech-stack">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">TypeScript</span>
                  <span className="tech-tag">CSS3</span>
                  <span className="tech-tag">Vite</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-code">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
                    </svg>
                    Code
                  </button>
                  <button className="btn-demo">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                    </svg>
                    Demo
                  </button>
                </div>
              </div>
            </div>

            {/* AI Dashboard */}
            <div className="project-card">
              <div className="project-image">
                <svg viewBox="0 0 400 200" className="placeholder-image">
                  <defs>
                    <linearGradient id="bg4" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1e1b4b" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="200" fill="url(#bg4)" />
                  <path d="M50 150 L100 120 L150 130 L200 100 L250 110 L300 80 L350 90" stroke="rgba(255,255,255,0.7)" strokeWidth="3" fill="none" />
                  <circle cx="100" cy="120" r="4" fill="#60a5fa" />
                  <circle cx="200" cy="100" r="4" fill="#60a5fa" />
                  <circle cx="300" cy="80" r="4" fill="#60a5fa" />
                  <rect x="50" y="40" width="300" height="2" fill="rgba(255,255,255,0.3)" />
                  <rect x="50" y="50" width="250" height="2" fill="rgba(255,255,255,0.3)" />
                  <rect x="50" y="60" width="200" height="2" fill="rgba(255,255,255,0.3)" />
                </svg>
              </div>
              <div className="project-content">
                <h3 className="project-title">AI Dashboard</h3>
                <p className="project-description">
                  An intelligent analytics dashboard with machine learning insights and data visualization components.
                </p>
                <div className="tech-stack">
                  <span className="tech-tag">Vue.js</span>
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">TensorFlow</span>
                  <span className="tech-tag">D3.js</span>
                </div>
                <div className="project-buttons">
                  <button className="btn-code">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
                    </svg>
                    Code
                  </button>
                  <button className="btn-demo">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                    </svg>
                    Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact-subtitle">Have a project in mind? Let's work together to create something amazing.</p>
          
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <h3 className="contact-card-title">Contact Information</h3>
              
              <div className="contact-item">
                <div className="contact-icon email-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">your@email.com</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon phone-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+62 123 4567 890</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon location-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Location</span>
                  <span className="contact-value">Jakarta, Indonesia</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form">
              <h3 className="contact-card-title">Send a Message</h3>
              
              <form className="message-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="form-input" 
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    className="form-input" 
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    className="form-textarea" 
                    placeholder="Your message..."
                    rows={5}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-send">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-left">
              <p className="copyright">© 2025 Portfolio. All rights reserved.</p>
              <p className="made-with">
                Made with <span className="heart">❤️</span> using React & Tailwind
              </p>
            </div>
            
            <div className="footer-right">
              <div className="social-links">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link github">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                
                <a href="mailto:your@email.com" className="social-link email">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App;
