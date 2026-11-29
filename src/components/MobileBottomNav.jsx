import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiHome, FiUser, FiBookOpen, FiCode, FiFolder } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { WHATSAPP_URL } from './WhatsAppButton'

void motion

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: FiHome },
  { id: 'about', label: 'About', icon: FiUser },
  { id: 'education', label: 'Education', icon: FiBookOpen },
  { id: 'skills', label: 'Skills', icon: FiCode },
  { id: 'projects', label: 'Projects', icon: FiFolder },
]

const MobileBottomNav = ({ currentPage = 'portfolio', onNavigateToProduction, onNavigateToPortfolio }) => {
  const [activeSection, setActiveSection] = useState('home')
  const { isNamasteDev } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      if (currentPage === 'production') return
      const scrollPosition = window.scrollY + 140
      const trackedSections = ['home', 'about', 'experience', 'education', 'skills', 'projects', 'contact']

      for (const section of trackedSections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            if (section === 'experience') {
              setActiveSection('about')
            } else if (section === 'contact') {
              setActiveSection('projects')
            } else {
              setActiveSection(section)
            }
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPage])

  const scrollToSection = (sectionId) => {
    if (sectionId === 'production') {
      onNavigateToProduction?.()
      return
    }
    setActiveSection(sectionId)
    if (currentPage === 'production') {
      onNavigateToPortfolio?.(sectionId)
      return
    }
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const resolvedActive = currentPage === 'production' ? 'production' : activeSection

  return (
    <div
      className="fixed bottom-3 inset-x-3 z-50 flex items-center gap-2.5 md:hidden pointer-events-none"
      role="region"
      aria-label="Mobile bottom navigation"
    >
      {/* Left Flipkart-style floating pill bar */}
      <div
        className={`pointer-events-auto flex-1 h-14 rounded-full p-1 flex items-center justify-between gap-0.5 backdrop-blur-xl transition-colors duration-300 ${
          isNamasteDev
            ? 'bg-[#0f131d]/95 border border-amber-500/25 shadow-[0_8px_30px_rgba(0,0,0,0.65)]'
            : 'bg-white/95 border border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.14)]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = resolvedActive === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center flex-auto px-2 h-full rounded-[18px] transition-colors duration-200 active:scale-95 ${
                isActive
                  ? isNamasteDev
                    ? 'text-amber-400'
                    : 'text-blue-600'
                  : isNamasteDev
                    ? 'text-slate-300 hover:text-amber-300'
                    : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-bottom-active-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className={`absolute inset-0 rounded-[18px] ${
                    isNamasteDev
                      ? 'bg-amber-500/15 border border-amber-500/35 shadow-[inset_0_1px_0_rgba(251,191,36,0.15)]'
                      : 'bg-blue-500/10 border border-blue-500/15'
                  }`}
                />
              )}
              <Icon className="w-4 h-4 relative z-10" strokeWidth={isActive ? 2.3 : 1.9} />
              <span
                className={`text-[9.5px] leading-none mt-1 relative z-10 tracking-tight ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Right separate circular WhatsApp button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Balwant Kiraula on WhatsApp"
        className={`pointer-events-auto relative shrink-0 w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-tr from-emerald-500 via-green-500 to-teal-500 text-white transition-transform duration-200 active:scale-95 ${
          isNamasteDev
            ? 'ring-2 ring-amber-400/35 shadow-[0_8px_24px_rgba(16,185,129,0.35)]'
            : 'ring-2 ring-white/90 shadow-[0_8px_24px_rgba(16,185,129,0.4)]'
        }`}
      >
        <span
          className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping pointer-events-none"
          aria-hidden="true"
        />
        <FaWhatsapp className="w-7 h-7 relative z-10" />
      </a>
    </div>
  )
}

export default MobileBottomNav
