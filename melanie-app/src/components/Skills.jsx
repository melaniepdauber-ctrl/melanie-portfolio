import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import './Skills.css'

const categories = [
  {
    name: 'Technical Leadership',
    color: '#ff2d95',
    skills: [
      { name: 'Cloud Architecture', level: 95 },
      { name: 'AI / Machine Learning', level: 90 },
      { name: 'Enterprise Automation', level: 92 },
      { name: 'Technical Strategy', level: 95 },
      { name: 'Solution Architecture', level: 88 },
    ],
  },
  {
    name: 'Financial Services',
    color: '#00f5ff',
    skills: [
      { name: 'Banking Technology', level: 90 },
      { name: 'Risk & Compliance', level: 85 },
      { name: 'Capital Markets', level: 82 },
      { name: 'Insurance Tech', level: 80 },
      { name: 'Regulatory Frameworks', level: 88 },
    ],
  },
  {
    name: 'Leadership & Management',
    color: '#b44dff',
    skills: [
      { name: 'Team Building', level: 95 },
      { name: 'Client Engagement', level: 92 },
      { name: 'Innovation Culture', level: 90 },
      { name: 'Stakeholder Management', level: 88 },
      { name: 'Patent Development', level: 95 },
    ],
  },
]

export default function Skills() {
  const [ref, visible] = useReveal()
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="skills" className="skills-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">
          A blend of deep technical knowledge and financial services domain expertise.
        </p>

        <div className="skills-tabs">
          {categories.map((cat, i) => (
            <button
              key={cat.name}
              className={`skill-tab ${activeCategory === i ? 'active' : ''}`}
              onClick={() => setActiveCategory(i)}
              style={{ '--tab-color': cat.color }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {categories[activeCategory].skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`skill-bar-container reveal ${visible ? 'visible' : ''} reveal-delay-${i + 1}`}
            >
              <div className="skill-bar-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent" style={{ color: categories[activeCategory].color }}>
                  {skill.level}%
                </span>
              </div>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{
                    width: visible ? `${skill.level}%` : '0%',
                    background: `linear-gradient(90deg, ${categories[activeCategory].color}, ${categories[activeCategory].color}88)`,
                    transitionDelay: `${i * 0.1}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="skills-fun-facts">
          <div className="neon-card fun-fact">
            <div className="fun-fact-number" style={{ color: '#ff2d95' }}>18</div>
            <div className="fun-fact-label">Patents Filed</div>
          </div>
          <div className="neon-card fun-fact">
            <div className="fun-fact-number" style={{ color: '#00f5ff' }}>IBM</div>
            <div className="fun-fact-label">Master Inventor</div>
          </div>
          <div className="neon-card fun-fact">
            <div className="fun-fact-number" style={{ color: '#b44dff' }}>G1000</div>
            <div className="fun-fact-label">Financial Clients</div>
          </div>
        </div>
      </div>
    </section>
  )
}
