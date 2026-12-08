import useScrollAnimation from '../hooks/useScrollAnimation'

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    items: ['Python', 'JavaScript', 'C++', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['React', 'HTML5', 'CSS3', 'Chart.js'],
  },
  {
    title: 'Backend & Databases',
    items: ['Node.js', 'Express', 'FastAPI', 'MongoDB', 'MySQL', 'RESTful APIs'],
  },
  {
    title: 'AI / ML & Data Analytics',
    items: ['scikit-learn', 'TensorFlow.js', 'Pandas', 'NumPy', 'Tableau'],
  },
  {
    title: 'IoT & Developer Tools',
    items: ['ESP32/IoT', 'Git', 'GitHub', 'Postman', 'VS Code'],
  },
]

function Skills() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      ref={ref}
      className={`section fade-section ${isVisible ? 'visible' : ''}`}
      id="skills"
    >
      <div className="section-header">
        <span className="section-eyebrow">02 / Technical Stack</span>
        <h2 className="section-title">Skills &amp; Technologies</h2>
        <p className="section-subtitle">
          Core languages, frameworks, ML libraries, and hardware tools I use to
          build full-stack and intelligent systems.
        </p>
      </div>

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((category) => (
          <div className="skill-category" key={category.title}>
            <h3 className="skill-category-title">
              <span className="skill-category-dot" aria-hidden="true" />
              {category.title}
            </h3>
            <div className="skill-pills">
              {category.items.map((skill) => (
                <span className="skill-pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
