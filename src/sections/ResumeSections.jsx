import { useRef } from 'react'
import { ArrowUpRight, Award, BookOpen, GraduationCap, Presentation, Trophy } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import SectionHeading from '../components/SectionHeading.jsx'

function AnimatedSection({ id, className = '', children }) {
  const section = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.resume-card', {
      y: 28,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section.current,
        start: 'top 78%',
        once: true,
      },
    })
  }, { scope: section })

  return <section className={`section resume-section ${className}`} id={id} ref={section}><div className="section-inner">{children}</div></section>
}

export function Education({ data }) {
  return (
    <AnimatedSection id="education" className="education-section">
      <SectionHeading eyebrow={data.copy.educationEyebrow} title={data.copy.educationTitle} />
      <div className="education-grid">
        {data.education.map((item) => (
          <article className="resume-card education-card" key={item.institution}>
            <GraduationCap size={19} aria-hidden="true" />
            <span className="resume-period">{item.period}</span>
            <h3>{item.program}</h3>
            <p>{item.institution}</p>
            <span className="education-location">{item.location}</span>
            <strong>{item.result}</strong>
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}

export function Certifications({ data }) {
  return (
    <AnimatedSection id="certifications" className="certifications-section">
      <SectionHeading eyebrow={data.copy.certificationsEyebrow} title={data.copy.certificationsTitle} />
      <div className="certification-grid">
        {data.certifications.map((item) => (
          <article className="resume-card certification-card" key={`${item.name}-${item.provider}`}>
            <div className="certificate-preview">
              {item.image
                ? <img src={item.image} alt={`${item.name} certificate`} loading="lazy" />
                : <div className="certificate-placeholder"><Award size={21} aria-hidden="true" /><span>{item.provider}</span><small>Certificate image not supplied</small></div>}
            </div>
            <h3>{item.name}</h3>
            <p>{item.provider}</p>
            {item.detail && <span className="certification-detail">{item.detail}</span>}
            {item.date && <span className="certification-detail">{item.date}</span>}
            {item.credentialUrl && <a className="certificate-link" href={item.credentialUrl} target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14} /></a>}
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}

export function Publications({ data }) {
  return (
    <AnimatedSection id="publications" className="publications-section">
      <SectionHeading eyebrow={data.copy.publicationsEyebrow} title={data.copy.publicationsTitle} />
      <div className="publication-list">
        {data.publications.map((item) => (
          <article className="resume-card publication-card" key={item.isbn}>
            <div className="publication-icon"><BookOpen size={22} aria-hidden="true" /></div>
            <div>
              <span className="resume-period">{item.type} · {item.date}</span>
              <h3>{item.title}</h3>
              <p className="publication-author">Author: {item.author}</p>
              <p className="publication-book">{item.bookTitle}</p>
              <p>{item.description}</p>
              <span className="publication-meta">{item.publisher} <span>·</span> ISBN {item.isbn}</span>
              {item.url && <a className="publication-link" href={item.url} target="_blank" rel="noreferrer">Publication details <ArrowUpRight size={14} /></a>}
            </div>
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}

export function Presentations({ data }) {
  return (
    <AnimatedSection id="presentations" className="presentations-section">
      <SectionHeading eyebrow={data.copy.presentationsEyebrow} title={data.copy.presentationsTitle} description={data.copy.presentationsDescription} />
      <div className="presentation-grid">
        {data.conferencePresentations.map((item) => (
          <article className="resume-card presentation-card" key={item.title}>
            <Presentation size={20} aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.venue}</p>
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}

export function Achievements({ data }) {
  const milestones = data.achievements.map((item) => ({ ...item, type: 'Achievement' }))

  return (
    <AnimatedSection id="achievements" className="achievements-section">
      <SectionHeading eyebrow={data.copy.achievementsEyebrow} title={data.copy.achievementsTitle} />
      <div className="achievement-timeline">
        {milestones.map((milestone) => (
          <article className="resume-card achievement-card" key={`${milestone.type}-${milestone.title}`}>
            <span className="achievement-date">{milestone.date}</span>
            <div className="achievement-marker"><Trophy size={17} aria-hidden="true" /></div>
            <div className="achievement-copy">
              <span>{milestone.type}</span>
              <h3>{milestone.title}</h3>
              <p>{milestone.description}</p>
            </div>
            <ArrowUpRight size={17} aria-hidden="true" />
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}
