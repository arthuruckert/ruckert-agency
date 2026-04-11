import { useState, useCallback, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import SplashIntro from './components/SplashIntro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import ValueProps from './components/ValueProps'
import Results from './components/Results'
import ResultsProof from './components/ResultsProof'
import ResultsShowcase from './components/ResultsShowcase'
import PortfolioScroll from './components/PortfolioScroll'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import Pricing from './components/Pricing'
import DemoCall from './components/DemoCall'
import LeadForm from './components/LeadForm'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AmbientSound from './components/AmbientSound'
import CursorFollower from './components/CursorFollower'
import ScrollReveal from './components/ScrollReveal'
import CaseChart from './components/CaseChart'
import ExpertiseBar from './components/ExpertiseBar'
import BigNumbers from './components/BigNumbers'
import CasesPage from './pages/CasesPage'
import './index.css'

function HomePage({ splashDone }) {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ScrollReveal><CaseChart /></ScrollReveal>
        <ScrollReveal><Services /></ScrollReveal>
        <ScrollReveal><ExpertiseBar /></ScrollReveal>
        <ScrollReveal><Testimonials /></ScrollReveal>
        <ScrollReveal><BigNumbers /></ScrollReveal>
        <ScrollReveal><LeadForm /></ScrollReveal>

        <ScrollReveal><ResultsProof /></ScrollReveal>
        <ScrollReveal><PortfolioScroll /></ScrollReveal>
        <ScrollReveal><DemoCall /></ScrollReveal>
      </main>
      <ScrollReveal><Footer /></ScrollReveal>
    </>
  )
}

export default function App() {
  const [splashDone, setSplashDone] = useState(false)
  const handleSplashComplete = useCallback(() => setSplashDone(true), [])
  const location = useLocation()

  // Skip splash on /cases route
  const isCasesPage = location.pathname === '/cases'

  useEffect(() => {
    if (isCasesPage) setSplashDone(true)
  }, [isCasesPage])

  // Global scroll reveal for inner elements (cards, headings, etc.)
  useEffect(() => {
    if (!splashDone) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    // Small delay to let DOM settle
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal-item').forEach((el) => {
        observer.observe(el)
      })
    }, 100)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [splashDone])

  return (
    <LanguageProvider>
      {!splashDone && !isCasesPage && <SplashIntro onComplete={handleSplashComplete} />}

      <div style={{
        opacity: splashDone ? 1 : 0,
        transform: splashDone ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s',
      }}>
        <Routes>
          <Route path="/" element={<HomePage splashDone={splashDone} />} />
          <Route path="/cases" element={<CasesPage />} />
        </Routes>
      </div>

      <AmbientSound />
      <CursorFollower />
    </LanguageProvider>
  )
}
