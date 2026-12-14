import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ArrowUpRight, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'

function ProjectCard({ project, index }) {
  return (
    <motion.article className={`project-card${index === 0 ? ' project-card--featured' : ''}`} whileHover={{ y: -5 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
      <div className="project-image">
        {project.thumbnail
          ? <img className="project-thumbnail" src={project.thumbnail} alt={`${project.name} preview`} loading="lazy" />
          : <div className={`project-art project-art--${index + 1}`} role="img" aria-label={`${project.name} abstract project preview`}><span>{project.name.split(/\s+/).map((part) => part[0]).join('')}</span><small>{project.technologies.slice(0, 3).join(' · ')}</small></div>}
        <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
        {project.liveUrl && <motion.a className="project-open" href={project.liveUrl} aria-label={`Visit ${project.name}`} target="_blank" rel="noreferrer" whileHover={{ rotate: 45, scale: 1.08 }}><ArrowUpRight size={20} /></motion.a>}
      </div>
      <div className="project-info">
        <div className="project-meta">
          <span>{project.period}</span>
          <div className="project-links">
            {project.githubUrl && <a href={project.githubUrl} aria-label={`${project.name} GitHub repository`} target="_blank" rel="noreferrer"><Github size={16} /></a>}
            {project.liveUrl && <a href={project.liveUrl} aria-label={`${project.name} live site`} target="_blank" rel="noreferrer"><ArrowUpRight size={16} /></a>}
          </div>
        </div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <p className="project-objective"><strong>Objective</strong> {project.objective}</p>
        <ul className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <div className="project-stack">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </motion.article>
  )
}

export default function Projects({ data }) {
  const section = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.from('.project-card', {
      y: 26,
      opacity: 0,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section.current,
        start: 'top 78%',
        once: true,
      },
    })
  }, { scope: section })

  return (
    <section className="section projects-section" id="projects" ref={section}>
      <div className="section-inner">
        <SectionHeading eyebrow={data.copy.projectsEyebrow} title={data.copy.projectsTitle} description={data.copy.projectsDescription} />
        <div className="projects-grid">{data.projects.map((project, index) => <ProjectCard project={project} index={index} key={project.name} />)}</div>
      </div>
    </section>
  )
}
