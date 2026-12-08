import useScrollAnimation from '../hooks/useScrollAnimation'

function Contact() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      ref={ref}
      className={`section fade-section ${isVisible ? 'visible' : ''}`}
      id="contact"
    >
      <div className="contact-card">
        <span className="section-eyebrow">04 / Contact</span>
        <h2 className="section-title">Let&apos;s Connect</h2>
        <p className="contact-desc">
          Have an idea, project, or opportunity in mind? I&apos;m open to full-stack,
          AI/ML, and software engineering roles.
        </p>

        <div className="contact-links">
          <a href="mailto:Shivkumarbarpete78@gmail.com" className="contact-pill">
            Shivkumarbarpete78@gmail.com ↗
          </a>
          <a
            href="https://github.com/shivkumarbarpete-byte"
            target="_blank"
            rel="noreferrer"
            className="contact-pill"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/shivkumarbarpete/"
            target="_blank"
            rel="noreferrer"
            className="contact-pill"
          >
            LinkedIn ↗
          </a>
          <a href="tel:+919713883523" className="contact-pill">
            +91 97138 83523 ↗
          </a>
        </div>

        <p className="footer-text">
          © {new Date().getFullYear()} Shivkumar Barpete · Built with React &amp; Vite
        </p>
      </div>
    </section>
  )
}

export default Contact
