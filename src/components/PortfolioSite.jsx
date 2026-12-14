import { useEffect, useState } from 'react'
import { ArrowUp, Menu, X } from 'lucide-react'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import { Achievements, Certifications, Education, Publications, Presentations } from '../sections/ResumeSections.jsx'
import Projects from '../sections/Projects.jsx'
import Skills from '../sections/Skills.jsx'
import Contact from '../sections/Contact.jsx'

const sectionComponents = {
  home: Hero,
  about: About,
  education: Education,
  skills: Skills,
  projects: Projects,
  certifications: Certifications,
  publications: Publications,
  presentations: Presentations,
  achievements: Achievements,
  contact: Contact,
}

function initialsFor(name) {
  return name.split(/\s+/).map((part) => part[0]).join('')
}

let scrollFrame = 0

function scrollToElement(id, behavior = 'smooth') {
  const target = document.getElementById(id)
  if (!target) return
  const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 12)
  cancelAnimationFrame(scrollFrame)

  if (behavior === 'auto' || Math.abs(top - window.scrollY) < 2) {
    window.scrollTo({ top, behavior: 'instant' })
    return
  }

  const start = window.scrollY
  const distance = top - start
  const duration = 720
  let startedAt

  function animateScroll(timestamp) {
    if (startedAt === undefined) startedAt = timestamp
    const progress = Math.min((timestamp - startedAt) / duration, 1)
    const eased = 1 - ((1 - progress) ** 3)
    window.scrollTo({ top: start + distance * eased, behavior: 'instant' })
    if (progress < 1) scrollFrame = requestAnimationFrame(animateScroll)
    else scrollFrame = 0
  }

  scrollFrame = requestAnimationFrame(animateScroll)
}

export default function PortfolioSite({ data }) {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const sections = data.navigation
    .map((item) => ({ ...item, Component: sectionComponents[item.id] }))
    .filter((item) => item.Component)

  function navigateTo(id) {
    scrollToElement(id, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth')
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
    setMenuOpen(false)
  }

  useEffect(() => {
    const observedSections = document.querySelectorAll('main section[id]')
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-22% 0px -58% 0px', threshold: [0, 0.1, 0.25, 0.5] })

    observedSections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [sections.length])

  useEffect(() => {
    const initialId = window.location.hash.slice(1)
    if (!initialId) return
    requestAnimationFrame(() => scrollToElement(initialId, 'auto'))
  }, [])

  useEffect(() => {
    function handleHistoryNavigation() {
      const id = window.location.hash.slice(1) || 'home'
      scrollToElement(id)
      setMenuOpen(false)
    }

    window.addEventListener('popstate', handleHistoryNavigation)
    return () => window.removeEventListener('popstate', handleHistoryNavigation)
  }, [])

  useEffect(() => {
    function stopScrollAnimation() {
      cancelAnimationFrame(scrollFrame)
      scrollFrame = 0
    }

    window.addEventListener('wheel', stopScrollAnimation, { passive: true })
    window.addEventListener('touchstart', stopScrollAnimation, { passive: true })
    window.addEventListener('keydown', stopScrollAnimation)
    return () => {
      window.removeEventListener('wheel', stopScrollAnimation)
      window.removeEventListener('touchstart', stopScrollAnimation)
      window.removeEventListener('keydown', stopScrollAnimation)
    }
  }, [])

  useEffect(() => {
    const updateScrollState = () => setShowBackToTop(window.scrollY > 560)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  function handleNavigation(event, id) {
    event.preventDefault()
    navigateTo(id)
  }

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content" onClick={(event) => handleNavigation(event, 'main-content')}>Skip to content</a>
      <header className="site-header">
        <a className="site-brand" href="#home" onClick={(event) => handleNavigation(event, 'home')} aria-label={`${data.personal.name} home`}>
          {initialsFor(data.personal.name)}<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
          {sections.map((section) => (
            <a
              href={`#${section.id}`}
              key={section.id}
              aria-current={activeSection === section.id ? 'location' : undefined}
              onClick={(event) => handleNavigation(event, section.id)}
            >
              {section.label}
            </a>
          ))}
        </nav>
        <a className="header-resume" href={data.personal.resume} download>{data.copy.downloadResume}</a>
      </header>

      <main id="main-content">
        {sections.map(({ id, Component }) => <Component key={id} data={data} onNavigate={navigateTo} />)}
      </main>

      <button
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        type="button"
        aria-label="Back to top"
        onClick={() => navigateTo('home')}
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={18} />
      </button>
    </div>
  )
}
