import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PortfolioSite from './components/PortfolioSite.jsx'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function App() {
  const [portfolio, setPortfolio] = useState(null)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true

    fetch('/portfolio.json')
      .then((response) => {
        if (!response.ok) throw new Error(`Portfolio data could not be loaded (${response.status}).`)
        return response.json()
      })
      .then((data) => {
        if (active) setPortfolio(data)
      })
      .catch((error) => {
        if (active) setLoadError(error.message)
      })

    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!portfolio) return
    document.title = portfolio.site.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', portfolio.site.description)
  }, [portfolio])

  if (loadError) {
    return <main className="app-message" role="alert">{loadError}</main>
  }

  if (!portfolio) {
    return <main className="app-message" aria-live="polite">Loading portfolio…</main>
  }

  return <PortfolioSite data={portfolio} />
}
