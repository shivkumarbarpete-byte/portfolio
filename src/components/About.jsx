import useScrollAnimation from '../hooks/useScrollAnimation'

function About() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      ref={ref}
      className={`section fade-section ${isVisible ? 'visible' : ''}`}
      id="about"
    >
      <div className="section-header">
        <span className="section-eyebrow">01 / About</span>
        <h2 className="section-title">About Me</h2>
      </div>

      <div className="about-card">
        <div>
          <p className="about-text">
            I&apos;m a Full Stack Developer pursuing my Master of Computer
            Applications (MCA), with hands-on experience building end-to-end web
            applications using the MERN stack and Python backends. Alongside web
            development, I work on AI/ML and IoT projects—combining predictive
            modeling, computer vision, and real-time hardware dashboards to solve
            practical problems.
          </p>

          <div className="about-actions">
            <a
              href="https://drive.google.com/file/d/1MukyJUQJ2YbidPIPkQAXaDcNcMewjkfa/view?usp=drive_link"
              download="Shivkumar_Barpete_Resume.pdf"
              className="btn btn-resume"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume 
            </a>
            <a
              href="https://github.com/shivkumarbarpete-byte"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              GitHub Profile ↗
            </a>
          </div>
        </div>

        <div className="about-meta-grid">
          <div className="about-meta-item">
            <p className="info-label">Currently</p>
            <p className="info-value">Master of Computer Applications (MCA)</p>
          </div>
          <div className="about-meta-item">
            <p className="info-label">Focus Areas</p>
            <p className="info-value">MERN Stack · FastAPI · ML · ESP32 IoT</p>
          </div>
          <div className="about-meta-item">
            <p className="info-label">Based In</p>
            <p className="info-value">Bhopal, India</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
