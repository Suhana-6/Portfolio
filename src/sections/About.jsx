import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { BookOpen, Code2, FileText, Megaphone, Music2, PanelsTopLeft, Pencil } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'

const interestIcons = {
  'Web Development': Code2,
  'Digital Marketing': Megaphone,
  'Technical Documentation': FileText,
  'UI/UX Design': PanelsTopLeft,
}

const hobbyIcons = {
  'Reading Books & Poetry': BookOpen,
  'Drawing & Sketching': Pencil,
  'Listening to Music': Music2,
}

export default function About({ data }) {
  const section = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.about-reveal', {
      y: 32,
      opacity: 0,
      duration: 0.8,
      stagger: 0.13,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section.current,
        start: 'top 78%',
        once: true,
      },
    })
  }, { scope: section })

  return (
    <section className="section about-section" id="about" ref={section}>
      <div className="section-inner">
        <SectionHeading eyebrow={data.copy.aboutEyebrow} title={data.copy.aboutTitle} description={data.copy.aboutDescription} />
        <div className="about-details">
          <p className="about-objective about-reveal">{data.personal.objective}</p>
          <div className="about-facts">
            <article className="about-fact about-reveal">
              <span>{data.copy.aboutEducationLabel}</span>
              <h3>{data.education[0].program}</h3>
              <p>{data.education[0].institution}</p>
              <small>{data.education[0].period} · {data.education[0].result}</small>
            </article>
            <article className="about-fact about-reveal">
              <span>{data.copy.aboutFocusLabel}</span>
              <ul>{data.technicalAreas.map((area) => {
                const Icon = interestIcons[area]
                return <li key={area}>{Icon && <Icon size={13} aria-hidden="true" />}{area}</li>
              })}</ul>
            </article>
            <article className="about-fact about-reveal">
              <span>{data.copy.aboutLanguagesLabel}</span>
              <ul>{data.languages.map((language) => <li key={language}>{language}</li>)}</ul>
            </article>
            <article className="about-fact about-reveal">
              <span>{data.copy.aboutHobbiesLabel}</span>
              <ul>{data.hobbies.map((hobby) => {
                const Icon = hobbyIcons[hobby]
                return <li key={hobby}>{Icon && <Icon size={13} aria-hidden="true" />}{hobby}</li>
              })}</ul>
            </article>
            <article className="about-fact about-goal about-reveal">
              <span>{data.copy.careerGoalLabel}</span>
              <p>{data.personal.careerGoal}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
