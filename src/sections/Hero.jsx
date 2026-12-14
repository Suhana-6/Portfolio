import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

const PortfolioScene = lazy(() => import('../components/PortfolioScene.jsx'))

const intro = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function useCompactScene() {
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 700px), (prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px), (prefers-reduced-motion: reduce)')
    const update = () => setCompact(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return compact
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reducedMotion
}

export default function Hero({ data, onNavigate }) {
  const compact = useCompactScene()
  const reducedMotion = useReducedMotion()
  const { personal, navigation, copy } = data
  const initials = personal.name.split(/\s+/).map((part) => part[0]).join('')

  return (
    <section className="hero" id="home">
      <div className="hero-scene" aria-hidden="true"><Suspense fallback={null}><PortfolioScene compact={compact} reducedMotion={reducedMotion} /></Suspense></div>
      <div className="hero-content">
        <motion.div className="hero-copy" variants={intro} initial={reducedMotion ? false : 'hidden'} animate="visible">
          <motion.span className="eyebrow" variants={rise}><span className="eyebrow-dot" />{copy.heroKicker}</motion.span>
          <motion.h1 variants={rise}>{personal.name}</motion.h1>
          <motion.p className="hero-title" variants={rise}>{personal.professionalTitle}</motion.p>
          <motion.p variants={rise}>{copy.heroSummary}</motion.p>
          <motion.p className="hero-tagline" variants={rise}>{copy.heroTagline}</motion.p>
          <motion.div className="hero-actions" variants={rise}>
            <motion.a className="button button-primary" href="#projects" onClick={(event) => { event.preventDefault(); onNavigate('projects') }} whileHover={{ y: -3, boxShadow: '0 12px 35px rgba(36, 75, 58, .18)' }} whileTap={{ scale: 0.97 }}>{copy.heroAction} <ArrowUpRight size={17} /></motion.a>
            <motion.a className="button button-quiet" href={personal.resume} download whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>{copy.downloadResume} <span className="button-arrow">↓</span></motion.a>
          </motion.div>
        </motion.div>
        <motion.div className="hero-portrait" initial={reducedMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.2 }}>
          <motion.div className="portrait-frame" animate={reducedMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
            {personal.profilePhoto ? (
              <img src={personal.profilePhoto} alt={personal.name} />
            ) : (
              <div className="portrait-placeholder">
                <span>{initials}</span>
                <small>{copy.photoPlaceholder}</small>
              </div>
            )}
          </motion.div>
          <span className="portrait-orbit portrait-orbit--one" aria-hidden="true" />
          <span className="portrait-orbit portrait-orbit--two" aria-hidden="true" />
          <span className="portrait-caption"><ArrowDownRight size={14} /> {copy.heroPortraitCaption}</span>
        </motion.div>
      </div>
      <span className="hero-bottom-note">{navigation[0]?.label} · {data.personal.name}</span>
    </section>
  )
}
