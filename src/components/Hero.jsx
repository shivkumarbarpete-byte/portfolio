import useScrollAnimation from '../hooks/useScrollAnimation'

function Hero() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      id="top"
      ref={ref}
      className={`hero fade-section ${isVisible ? 'visible' : ''}`}
    >
      <div className="hero-badge">
        <span className="hero-badge-pulse" aria-hidden="true" />
        Full Stack · AI/ML · IoT Developer
      </div>

      <h1 className="hero-title">
        Hi, I&apos;m <span className="hero-title-gradient">Shivkumar Barpete</span>.
      </h1>

      <p className="hero-desc">
        I build full-stack web applications, machine learning prediction tools,
        and IoT-powered dashboards using React, Node.js, Python, FastAPI, and ESP32.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn btn-primary">
          Explore Projects ↓
        </a>
        <a
          href="https://drive.google.com/file/d/1MukyJUQJ2YbidPIPkQAXaDcNcMewjkfa/view?usp=drive_link"
          download="C:Shivkumar AIML.pdf"
          className="btn btn-resume"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download Resume
        </a>
        <a href="mailto:Shivkumarbarpete78@gmail.com" className="btn btn-secondary">
          Get in Touch ↗
        </a>
      </div>
    </section>
  )
}

export default Hero
