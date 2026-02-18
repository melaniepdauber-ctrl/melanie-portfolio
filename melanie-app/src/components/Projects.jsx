import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import './Projects.css'

const projects = [
  {
    title: 'AI-Powered Risk Analytics Platform',
    description: 'Led the design and deployment of an enterprise AI platform that automates risk assessment for major banking clients, reducing analysis time by 60%.',
    tags: ['AI/ML', 'Cloud', 'Risk Management', 'Python'],
    color: '#ff2d95',
    icon: '📊',
    impact: '60% faster risk analysis',
  },
  {
    title: 'Intelligent Document Processing',
    description: 'Architected an automation solution leveraging NLP and computer vision to process regulatory documents, saving 10,000+ manual hours annually.',
    tags: ['NLP', 'Automation', 'Compliance', 'Watson'],
    color: '#00f5ff',
    icon: '📄',
    impact: '10K+ hours saved yearly',
  },
  {
    title: 'Cloud Migration Framework',
    description: 'Developed a standardized cloud migration framework adopted across multiple Global 1000 financial institutions for hybrid cloud transformation.',
    tags: ['Cloud', 'Architecture', 'IBM Cloud', 'DevOps'],
    color: '#b44dff',
    icon: '☁️',
    impact: 'Adopted by 15+ clients',
  },
  {
    title: 'Patent Portfolio: AI Innovation',
    description: '18 patents spanning machine learning, process automation, and intelligent systems. Recognized as IBM Master Inventor for sustained innovation.',
    tags: ['Patents', 'Innovation', 'AI', 'Automation'],
    color: '#39ff14',
    icon: '💡',
    impact: '18 patents granted',
  },
]

export default function Projects() {
  const [ref, visible] = useReveal()
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Transformative solutions delivered for the world's leading financial institutions.
        </p>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`project-card neon-card reveal ${visible ? 'visible' : ''} reveal-delay-${i + 1}`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ '--card-color': project.color }}
            >
              <div className="project-icon">{project.icon}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-impact">
                <span className="impact-badge" style={{ color: project.color }}>
                  {project.impact}
                </span>
              </div>

              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="project-tag" style={{ borderColor: project.color + '44', color: project.color }}>
                    {tag}
                  </span>
                ))}
              </div>

              {hoveredIndex === i && (
                <div className="project-glow" style={{ background: project.color + '15' }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
