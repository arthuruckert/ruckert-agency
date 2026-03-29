import { useState, useCallback, useEffect } from 'react'
import SplashIntro from './components/SplashIntro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LogoBar from './components/LogoBar'
import Services from './components/Services'
import ValueProps from './components/ValueProps'
import Results from './components/Results'
import ResultsProof from './components/ResultsProof'
import ResultsShowcase from './components/ResultsShowcase'
import PortfolioScroll from './components/PortfolioScroll'
import SocialMediaCases from './components/SocialMediaCases'
import Cases from './components/Cases'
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
import './index.css'

export default function App() {
  const [splashDone, setSplashDone] = useState(false)
  const handleSplashComplete = useCallback(() => setSplashDone(true), [])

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
    <>
      {!splashDone && <SplashIntro onComplete={handleSplashComplete} />}

      <div style={{
        opacity: splashDone ? 1 : 0,
        transform: splashDone ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s',
      }}>
        <Navbar />
        <main>
          <Hero />
          <ScrollReveal><LeadForm /></ScrollReveal>
          <ScrollReveal><LogoBar /></ScrollReveal>
          <ScrollReveal><Services /></ScrollReveal>
          <ScrollReveal><ValueProps /></ScrollReveal>
          <ScrollReveal><ResultsShowcase /></ScrollReveal>
          <ScrollReveal><Results /></ScrollReveal>
          <ScrollReveal><ResultsProof /></ScrollReveal>
          <ScrollReveal><PortfolioScroll /></ScrollReveal>
          <ScrollReveal><SocialMediaCases /></ScrollReveal>
          <ScrollReveal><Cases /></ScrollReveal>
          <ScrollReveal><Testimonials /></ScrollReveal>
          <ScrollReveal><Process /></ScrollReveal>
          <ScrollReveal><Pricing /></ScrollReveal>
          <ScrollReveal><DemoCall /></ScrollReveal>
          <ScrollReveal><Contact /></ScrollReveal>
        </main>
        <ScrollReveal><Footer /></ScrollReveal>
      </div>

      <AmbientSound />
      <CursorFollower />
    </>
  )
}
