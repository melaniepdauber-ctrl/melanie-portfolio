import { useReveal } from '../hooks/useReveal'
import './Experience.css'

const timeline = [
  {
    role: 'Principal Manager, Account Technical Leaders',
    company: 'IBM',
    period: 'Present',
    description: 'Leading a team of Account Technical Leaders serving Global 1000 financial services clients. Driving AI and automation strategy, managing technical relationships, and ensuring solution delivery excellence.',
    highlights: ['Financial Services Market Leader', 'Team of 20+ Technical Leaders', 'Global 1000 Client Portfolio'],
    color: '#ff2d95',
  },
  {
    role: 'Master Inventor',
    company: 'IBM',
    period: 'Ongoing',
    description: 'Recognized as Master Inventor for sustained patent innovation. 18 patents spanning artificial intelligence, process automation, and intelligent systems for enterprise applications.',
    highlights: ['18 Granted Patents', 'AI & Automation Focus', 'Enterprise Innovation'],
    color: '#00f5ff',
  },
  {
    role: 'Technical Solutions Leader',
    company: 'IBM',
    period: 'Earlier',
    description: 'Designed and delivered enterprise technology solutions for major financial institutions. Led cloud migrations, implemented AI platforms, and drove digital transformation initiatives.',
    highlights: ['Cloud Architecture', 'AI Platform Delivery', 'Digital Transformation'],
    color: '#b44dff',
  },
]

export default function Experience() {
  const [ref, visible] = useReveal()

  return (
    <section id="experience" className="experience-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">
          A career built on innovation, leadership, and impact in financial services technology.
        </p>

        <div className="timeline">
          {timeline.map((item, i) => (
            <div
              key={item.role}
              className={`timeline-item reveal ${visible ? 'visible' : ''} reveal-delay-${i + 1}`}
            >
              <div className="timeline-marker" style={{ background: item.color, boxShadow: `0 0 20px ${item.color}44` }} />
              <div className="timeline-connector" />

              <div className="timeline-content neon-card">
                <div className="timeline-header">
                  <span className="timeline-period" style={{ color: item.color }}>{item.period}</span>
                  <span className="timeline-company">{item.company}</span>
                </div>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-desc">{item.description}</p>
                <div className="timeline-highlights">
                  {item.highlights.map(h => (
                    <span key={h} className="timeline-tag" style={{ borderColor: item.color + '44', color: item.color }}>
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
