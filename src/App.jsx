import { useState, useEffect, useCallback } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import ProductionProjects from './components/ProductionProjects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Education from './components/Education'
import WhatsAppButton from './components/WhatsAppButton'
import MobileBottomNav from './components/MobileBottomNav'
import { ThemeProvider } from './context/ThemeContext'

const isProductionRoute = () => {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/'
  return path === '/production-projects'
}

function App() {
  const [currentPage, setCurrentPage] = useState(() =>
    isProductionRoute() ? 'production' : 'portfolio'
  )

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPage(isProductionRoute() ? 'production' : 'portfolio')
    }
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('popstate', syncRoute)
    }
  }, [])

  useEffect(() => {
    document.title =
      currentPage === 'production'
        ? 'Production Projects — Balwant Kiraula | Frontend Developer'
        : 'Balwant Kiraula — Frontend Developer (Next.js & React.js) | Portfolio'
  }, [currentPage])

  const navigateToProduction = useCallback(() => {
    if (window.location.pathname !== '/production-projects') {
      window.history.pushState(null, '', '/production-projects')
    }
    setCurrentPage('production')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const navigateToPortfolio = useCallback((sectionId) => {
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/')
    }
    setCurrentPage('portfolio')
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 80)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <ThemeProvider>
      <div className="min-h-screen text-slate-800 pt-16 scroll-smooth">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-purple-600"
        >
          Skip to main content
        </a>
        <Navbar
          currentPage={currentPage}
          onNavigateToProduction={navigateToProduction}
          onNavigateToPortfolio={navigateToPortfolio}
        />
        <main id="main-content">
          {currentPage === 'production' ? (
            <ProductionProjects onBackToPortfolio={() => navigateToPortfolio()} />
          ) : (
            <>
              <Hero />
              <About />
              <Experience />
              <Education />
              <Skills />
              <Projects />
              <Contact />
            </>
          )}
        </main>
        <Footer
          currentPage={currentPage}
          onNavigateToProduction={navigateToProduction}
          onNavigateToPortfolio={navigateToPortfolio}
        />
        <WhatsAppButton />
        <MobileBottomNav
          currentPage={currentPage}
          onNavigateToProduction={navigateToProduction}
          onNavigateToPortfolio={navigateToPortfolio}
        />
      </div>
    </ThemeProvider>
  )
}

export default App
