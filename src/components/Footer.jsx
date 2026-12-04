import { FaHeart } from 'react-icons/fa'
import { FiCode, FiTerminal } from 'react-icons/fi'

const Footer = ({ currentPage = 'portfolio', onNavigateToProduction, onNavigateToPortfolio }) => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Production Projects', href: '/production-projects', isPage: true },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ]

  const socialLinks = [
    {
      name: 'GitHub',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
      href: 'https://github.com/Balwantkiraula'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      href: 'https://www.linkedin.com/in/balwant-kiraula/'
    }
  ]

  const scrollToSection = (link) => {
    if (link.isPage) {
      onNavigateToProduction?.()
      return
    }
    const sectionId = link.href.replace('#', '')
    if (currentPage === 'production') {
      onNavigateToPortfolio?.(sectionId)
      return
    }
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-[#07080c] border-t border-slate-800 text-white relative overflow-hidden pb-20 md:pb-0">
      {/* Background Subtle Mesh grid */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm-20-18c9.941 0 18 8.059 18 18s-8.059 18-18 18-18-8.059-18-18 8.059-18 18-18z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center md:text-left">
          {/* Developer Brand Section */}
          <div className="lg:col-span-2 space-y-4 flex flex-col items-center md:items-start">
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-cyan-500 rounded-xl flex items-center justify-center font-mono font-bold text-white shadow-md text-sm border border-white/20">
                &lt;BK/&gt;
              </div>
              <div className="text-left">
                <span className="text-2xl font-extrabold text-white tracking-tight block">Balwant Kiraula</span>
                <p className="text-xs text-cyan-400 font-mono font-medium">frontend.developer()</p>
              </div>
            </div>

            <p className="text-slate-300 max-w-md leading-relaxed text-sm font-normal mx-auto md:mx-0">
              Specialized in crafting modern, responsive web applications with React.js, Next.js, and clean UI architecture.
            </p>

            {/* Dev Status Chip */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800/80 border border-slate-700/70 rounded-full text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              status: open_for_opportunities
            </div>

            <div className="flex justify-center md:justify-start space-x-3 pt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800/90 hover:bg-amber-500 hover:text-black rounded-xl flex items-center justify-center text-slate-300 transition-all duration-300 hover:scale-110 border border-slate-700/60"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 font-mono">
              Navigation
            </h3>
            <ul className="space-y-2.5 flex flex-col items-center md:items-start">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link)}
                    className="text-slate-400 hover:text-amber-400 transition-colors text-sm font-medium hover:translate-x-1 duration-200 cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 font-mono">
              Contact
            </h3>
            <div className="space-y-3 text-xs sm:text-sm font-normal flex flex-col items-center md:items-start">
              <div className="flex items-center justify-center md:justify-start space-x-2.5 text-slate-300">
                <svg className="w-4 h-4 shrink-0 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:balwantkiraula123@gmail.com" className="text-slate-300 hover:text-white transition-colors truncate">
                  balwantkiraula123@gmail.com
                </a>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2.5 text-slate-300">
                <svg className="w-4 h-4 shrink-0 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+917618135309" className="text-slate-300 hover:text-white transition-colors">
                  +91 7618135309
                </a>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2.5 text-slate-300">
                <svg className="w-4 h-4 shrink-0 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Uttarakhand, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Developer Bottom Bar */}
        <div className="py-5 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
            {/* Developer Tagline on Left */}
            <div className="flex items-center gap-2 font-mono">
              <span className="text-cyan-400 font-bold">&lt;/&gt;</span>
              <span>Designed &amp; Developed by</span>
              <span className="text-slate-200 font-semibold font-sans">Balwant Kiraula</span>
            </div>

            {/* Tech Stack & Copyright on Right */}
            <div className="flex items-center gap-1.5 text-slate-300">
              <span>&copy; {currentYear} &bull; Built with</span>
              <FaHeart className="inline text-rose-500 animate-pulse text-xs" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
