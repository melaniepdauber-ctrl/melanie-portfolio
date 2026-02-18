import { useReveal } from '../hooks/useReveal'
import './About.css'

const highlights = [
  { icon: '🧠', title: 'Master Inventor', desc: '18 patents in AI, automation, and cloud technologies' },
  { icon: '🏦', title: 'Financial Services', desc: 'Deep domain expertise in Global 1000 banking institutions' },
  { icon: '🚀', title: 'Innovation Leader', desc: 'Driving solutions from conception to market success' },
  { icon: '👥', title: 'Team Builder', desc: 'Leading cross-functional teams of technical professionals' },
]

export default function About() {
  const [ref, visible] = useReveal()

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className={`container ${visible ? 'visible' : ''}`}>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Technology leader passionate about transforming financial services through innovation.
        </p>

        <div className="about-content">
          <div className="about-text">
            <p>
              I'm <strong>Melanie Bendix</strong>, an IBM Principal Manager leading Account Technical
              Leaders in the Financial Services market. With over 9 years of experience,
              I specialize in driving AI and automation solutions that transform how
              Global 1000 financial institutions operate.
            </p>
            <p>
              As a recognized <span className="highlight">Master Inventor</span> with 18 patents,
              I bring a unique combination of technical depth and business acumen to every
              engagement. My work bridges the gap between cutting-edge technology and
              practical enterprise implementation.
            </p>
            <p>
              I'm passionate about building high-performing teams and fostering a
              culture of innovation that delivers measurable impact for clients in
              banking, insurance, and capital markets.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((item, i) => (
              <div
                key={item.title}
                className={`highlight-card neon-card reveal ${visible ? 'visible' : ''} reveal-delay-${i + 1}`}
              >
                <span className="highlight-icon">{item.icon}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
