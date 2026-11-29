import { useState, useEffect, useRef } from 'react'
import { motion, LayoutGroup, AnimatePresence } from 'framer-motion'
import profileImage from '../assets/1757647829086.jpg'
import { FiDownload, FiSun, FiHome, FiUser, FiBookOpen, FiCode, FiFolder, FiMail, FiGlobe } from 'react-icons/fi'
import { FaFire } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

// Use motion explicitly to satisfy certain linters that don't detect JSX usage
void motion

const Navbar = ({ currentPage = 'portfolio', onNavigateToProduction, onNavigateToPortfolio }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme, isNamasteDev } = useTheme()
  const menuRef = useRef(null)
  const toggleBtnRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      if (currentPage === 'production') return

      // Update active section based on scroll position
      const sections = ['home', 'about', 'education', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPage])

  const scrollToSection = (sectionId) => {
    setMobileOpen(false)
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

  const navItems = [
    { id: 'home', label: 'Home', icon: FiHome },
    { id: 'about', label: 'About', icon: FiUser },
    { id: 'education', label: 'Education', icon: FiBookOpen },
    { id: 'skills', label: 'Skills', icon: FiCode },
    { id: 'projects', label: 'Projects', icon: FiFolder },
    { id: 'contact', label: 'Contact', icon: FiMail }
  ]

  const resolvedActive = currentPage === 'production' ? 'production' : activeSection

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const handlePointerDown = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(e.target)
      ) {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [mobileOpen])

  return (
    <motion.nav
      aria-label="Primary navigation"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
          ? 'bg-white/75 backdrop-blur-md shadow-sm border-b border-slate-200/50'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => scrollToSection('home')}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <motion.div
              className={`w-10 h-10 rounded-xl overflow-hidden shadow-sm border ${isNamasteDev ? 'border-amber-500/40 shadow-amber-500/20' : 'border-white/50'}`}
              whileHover={{ rotate: 5, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <img
                src={profileImage}
                alt="Balwant Kiraula"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.span
              className="text-xl font-extrabold text-slate-900 tracking-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              Balwant Kiraula
            </motion.span>
          </motion.div>

          {/* Desktop Navigation */}
          <LayoutGroup>
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-6">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    aria-current={resolvedActive === item.id ? 'true' : undefined}
                    className={`relative px-1 py-2 text-sm font-semibold transition-all duration-300 hover:text-purple-600 ${resolvedActive === item.id
                        ? 'text-purple-600 font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                      }`}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    {item.label}
                    {resolvedActive === item.id && (
                      <motion.span
                        layoutId="active-underline"
                        className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Subtle Production Projects Icon Button (Desktop) */}
              <motion.button
                type="button"
                onClick={() => scrollToSection('production')}
                className={`p-2 rounded-full border transition-all cursor-pointer ${
                  currentPage === 'production'
                    ? isNamasteDev
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-400 shadow-amber-500/15'
                      : 'bg-purple-50 border-purple-300 text-purple-600 shadow-xs'
                    : isNamasteDev
                      ? 'bg-white/5 border-amber-500/25 text-slate-300 hover:text-amber-400 hover:border-amber-500/45'
                      : 'bg-white/90 border-slate-200 text-slate-600 hover:text-purple-600 hover:border-purple-300'
                }`}
                whileHover={{ scale: 1.08, y: -1 }}
                whileTap={{ scale: 0.94 }}
                title="Production Projects"
                aria-label="Production Projects"
                aria-current={currentPage === 'production' ? 'page' : undefined}
              >
                <FiGlobe className="w-4 h-4" />
              </motion.button>

              {/* Dev Theme Toggle Button */}
              <motion.button
                type="button"
                onClick={toggleTheme}
                className={`relative px-3.5 py-1.5 rounded-full font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs border ${isNamasteDev
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 hover:bg-amber-500/25 shadow-amber-500/10'
                    : 'bg-white/90 border-slate-200 text-slate-700 hover:text-orange-600 hover:border-orange-300 hover:bg-white'
                  }`}
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                title={`Switch to ${isNamasteDev ? 'Light Theme' : 'Dev Theme'}`}
                aria-label="Toggle Theme"
              >
                {isNamasteDev ? (
                  <>
                    <FiSun className="text-amber-400 text-sm" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <FaFire className="text-orange-500 text-sm animate-pulse" />
                    <span>Dev Theme</span>
                  </>
                )}
              </motion.button>

              {/* Resume Download Button */}
              <motion.button
                onClick={() => {
                  const link = document.createElement('a')
                  link.href = '/BALWANT_resume.pdf'
                  link.download = 'BALWANT_resume.pdf'
                  document.body.appendChild(link)
                  link.click()
                  document.body.removeChild(link)
                }}
                className="group relative px-5 py-2 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full font-bold text-white shadow-sm hover:shadow-purple-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <span className="relative z-10 flex items-center gap-1.5 text-xs">
                  Resume
                  <FiDownload className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                </span>
              </motion.button>
            </div>
          </LayoutGroup>

          {/* Mobile menu and Theme Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-xl text-xs font-bold border ${isNamasteDev
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
                  : 'bg-white border-slate-200 text-slate-700'
                }`}
              aria-label="Toggle Theme"
              title={`Switch to ${isNamasteDev ? 'Light Theme' : 'Dev Theme'}`}
            >
              {isNamasteDev ? <FiSun className="text-base" /> : <FaFire className="text-orange-500 text-base" />}
            </button>

            <motion.button
              ref={toggleBtnRef}
              type="button"
              className="text-slate-600 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-550 rounded-md p-1.5"
              whileTap={{ scale: 0.9 }}
              whileHover={{ rotate: 3 }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              onClick={() => setMobileOpen(prev => !prev)}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Compact Floating Mobile Menu Popover */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] md:hidden"
              aria-hidden="true"
            />
            <motion.div
              ref={menuRef}
              id="mobile-nav-panel"
              initial={{ opacity: 0, scale: 0.94, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -8 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              style={{ transformOrigin: 'top right' }}
              className={`fixed top-[4.5rem] right-3 z-50 w-64 max-w-[calc(100vw-1.5rem)] rounded-2xl p-2.5 backdrop-blur-xl md:hidden ${
                isNamasteDev
                  ? 'bg-[#0d111a]/95 border border-amber-500/25 shadow-[0_20px_50px_rgba(0,0,0,0.75)] text-slate-100'
                  : 'bg-white/95 border border-slate-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.16)] text-slate-900'
              }`}
              role="region"
              aria-label="Mobile sections"
            >
              <div className="space-y-0.5">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = resolvedActive === item.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                        isActive
                          ? isNamasteDev
                            ? 'text-amber-400 bg-amber-500/15 border border-amber-500/30'
                            : 'text-purple-600 bg-purple-50 border border-purple-200/70'
                          : isNamasteDev
                            ? 'text-slate-300 hover:text-amber-300 hover:bg-slate-800/60 border border-transparent'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      {isActive && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isNamasteDev ? 'bg-amber-400' : 'bg-purple-600'
                          }`}
                        />
                      )}
                    </button>
                  )
                })}

                <button
                  type="button"
                  onClick={() => scrollToSection('production')}
                  aria-current={currentPage === 'production' ? 'page' : undefined}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    currentPage === 'production'
                      ? isNamasteDev
                        ? 'text-amber-400 bg-amber-500/15 border border-amber-500/30'
                        : 'text-purple-600 bg-purple-50 border border-purple-200/70'
                      : isNamasteDev
                        ? 'text-slate-300 hover:text-amber-300 hover:bg-slate-800/60 border border-transparent'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <FiGlobe className="w-4 h-4 shrink-0" />
                    <span>Production Projects</span>
                  </span>
                  {currentPage === 'production' && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isNamasteDev ? 'bg-amber-400' : 'bg-purple-600'
                      }`}
                    />
                  )}
                </button>
              </div>

              <div
                className={`my-2 border-t ${
                  isNamasteDev ? 'border-amber-500/15' : 'border-slate-200/80'
                }`}
              />

              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl font-bold text-xs border transition-all ${
                    isNamasteDev
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                      : 'bg-orange-50/80 border-orange-200 text-orange-700 hover:bg-orange-100'
                  }`}
                >
                  {isNamasteDev ? (
                    <>
                      <FiSun className="w-3.5 h-3.5" />
                      <span>Switch to Light Mode</span>
                    </>
                  ) : (
                    <>
                      <FaFire className="w-3.5 h-3.5 text-orange-500" />
                      <span>Switch to Dev Theme</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const link = document.createElement('a')
                    link.href = '/BALWANT_resume.pdf'
                    link.download = 'BALWANT_resume.pdf'
                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)
                    setMobileOpen(false)
                  }}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl font-bold text-white text-xs shadow-sm active:scale-[0.98]"
                >
                  <span>Download Resume</span>
                  <FiDownload className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
