import useScrollAnimation from '../hooks/useScrollAnimation'

// Add any additional projects to this array to render new cards automatically.
const PROJECTS = [
  {
    title: 'Stock Market Analysis & Prediction Tool',
    category: 'Data Science & ML',
    featured: true,
    description:
      'Full-stack data science app that fetches live NSE stock data, computes technical indicators (SMA, EMA, RSI), trains ML models (Linear Regression & Random Forest), performs news sentiment analysis, generates PDF reports, and displays an interactive multi-page Streamlit dashboard.',
    tech: [
      'Python',
      'Streamlit',
      'Plotly',
      'scikit-learn',
      'yfinance',
      'Pandas',
      'NumPy',
      'VADER Sentiment',
      'fpdf2',
    ],
    githubUrl: 'https://github.com/shivkumarbarpete-byte/stock-predictor-python',
    liveUrl: 'https://stock-predictor-python-juipuglwqubpvlatzptjbh.streamlit.app/',
  },
  {
    title: 'Advanced Food Safety Hub',
    category: 'Client-Side AI & Web App',
    description:
      'AI-powered food safety web app with barcode scanning, ML-based risk prediction, FSSAI compliance check, and interactive nutrition charts — runs entirely in the browser without any backend.',
    tech: ['HTML', 'CSS', 'JavaScript', 'TensorFlow.js', 'Chart.js', 'QuaggaJS'],
    githubUrl: 'https://github.com/shivkumarbarpete-byte/food-safety-hub',
    liveUrl: 'https://food-safety-new.vercel.app/',
  },
  {
    title: 'Adaptive Layout Engine',
    category: 'AI & Frontend Architecture',
    description:
      'AI-powered constraint-based layout engine that resolves a single ad specification into mathematically correct compositions across smartphones, TVs, kiosks, and billboards — without CSS media queries.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
    githubUrl: 'https://github.com/shivkumarbarpete-byte/adaptive-AI',
    liveUrl: 'https://adaptive-ai-virid.vercel.app/',
  },
  {
    title: 'Pooja Medical Store',
    category: 'React Web App',
    description:
      'Medical store management web application built with React for handling store operations and inventory.',
    tech: ['React 19', 'JavaScript', 'Vite'],
    githubUrl: 'https://github.com/shivkumarbarpete-byte/pooja-medical-store',
    liveUrl: 'https://pooja-medical-store-and-shree-shaya.vercel.app/',
  },
  {
    title: 'Movies Recommendation System',
    category: 'Machine Learning & Streamlit',
    description:
      'Content-based ML movie recommendation system using Cosine Similarity and CountVectorizer — select a movie and get similar recommendations with posters.',
    tech: ['Python', 'Streamlit', 'Pandas', 'scikit-learn'],
    githubUrl: 'https://github.com/shivkumarbarpete-byte/movies-recomendation-system',
    liveUrl: 'https://movies-recomendation-system-8xl7.onrender.com/',
  },
]

function Projects() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      ref={ref}
      className={`section fade-section ${isVisible ? 'visible' : ''}`}
      id="projects"
    >
      <div className="section-header">
        <span className="section-eyebrow">03 / Featured Work</span>
        <h2 className="section-title">Selected Projects</h2>
        <p className="section-subtitle">
          A selection of machine learning platforms, full-stack web apps, and
          data science tools I&apos;ve designed and built.
        </p>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <article
            className={`project-card ${project.featured ? 'project-card-featured' : ''}`}
            key={project.title}
          >
            <div>
              <div className="project-card-top">
                <span className="project-category">{project.category}</span>
                {project.featured && (
                  <span className="project-featured-badge">★ Featured Project</span>
                )}
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
            </div>

            <div>
              <div className="tech-tags">
                {project.tech.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="project-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link-btn project-link-live"
                  >
                    Live Demo ↗
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link-btn project-link-github"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
