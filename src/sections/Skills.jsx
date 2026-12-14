import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Braces, Code2, Database, Network, Server, Wrench } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const categoryIcons = {
  'Programming Languages': Braces,
  'Frontend Development': Code2,
  'Backend Development': Server,
  Databases: Database,
  'API Development': Network,
  'Tools & Platforms': Wrench,
}
const technologyEmojis = {
  Python: '🐍',
  HTML5: '🌐',
  CSS3: '🎨',
  JavaScript: '⚡',
  'Responsive Web Design': '📱',
  'Node.js': '🟢',
  'Express.js': '⚙️',
  MySQL: '🗄️',
  'RESTful API Design and Development': '🔌',
  GitHub: '🐙',
  'Visual Studio Code (VS Code)': '💻',
  Vercel: '▲',
  Render: '☁️',
}

export default function Skills({ data }) {
  const section = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.skill-group-card', {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.07,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section.current,
        start: 'top 78%',
        once: true,
      },
    })
  }, { scope: section })

  return (
    <section className="section skills-section" id="skills" ref={section}>
      <div className="section-inner skills-layout">
        <SectionHeading eyebrow={data.copy.skillsEyebrow} title={data.copy.skillsTitle} />
        <div className="skill-groups">
          {data.skills.map((group) => {
            const Icon = categoryIcons[group.category] || Code2
            return (
            <article className="skill-group-card" key={group.category}>
              <div className="skill-group-heading"><Icon size={20} aria-hidden="true" /><h3>{group.category}</h3></div>
              <div className="skill-items">{group.items.map((skill) => <span className="skill-pill" key={skill}><i aria-hidden="true">{technologyEmojis[skill] || '🔧'}</i>{skill}</span>)}</div>
            </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
