import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiGlobe,
  FiActivity,
} from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

import blazyncLogo from '../assets/production-logos/blazync.webp'
import myayushLogo from '../assets/production-logos/myayushclinic.png'
import manas360Logo from '../assets/production-logos/manas360.png'
import frappikLogo from '../assets/production-logos/frappik.png'
import gredLogo from '../assets/production-logos/gred.png'
import boostabrainLogo from '../assets/production-logos/boostabrain.webp'
import messegyLogo from '../assets/production-logos/messegy.png'
import sanliaLogo from '../assets/production-logos/sanlia.png'

void motion

const PRODUCTION_PROJECTS = [
  {
    id: 'blazync',
    name: 'Blazync Technologies',
    category: 'SaaS & Tech',
    domain: 'blazync.com',
    url: 'https://blazync.com/',
    logo: blazyncLogo,
    logoClass: 'max-h-9 max-w-[165px]',
    about:
      'AI automation and custom software company building high-performance web apps, AI agents, and cloud platforms.',
  },
  {
    id: 'myayushclinic',
    name: 'MyAyushClinic',
    category: 'Healthcare & Wellness',
    domain: 'myayushclinic.com',
    url: 'https://myayushclinic.com/home',
    logo: myayushLogo,
    logoClass: 'max-h-14 max-w-[130px] scale-110',
    about:
      'AI-powered AYUSH telemedicine platform connecting patients with verified Ayurveda, Homeopathy & Unani doctors.',
  },
  {
    id: 'manas360',
    name: 'MANAS360',
    category: 'Healthcare & Wellness',
    domain: 'manas360.com',
    url: 'https://manas360.com/landing',
    logo: manas360Logo,
    logoClass: 'max-h-12 max-w-[110px]',
    about:
      'Digital mental wellness ecosystem offering confidential online therapy, self-assessments, and mindfulness tools.',
  },
  {
    id: 'frappik',
    name: 'Frappik',
    category: 'D2C & E-Commerce',
    domain: 'frappik.com',
    url: 'https://frappik.com/',
    logo: frappikLogo,
    logoClass: 'max-h-12 max-w-[145px]',
    about:
      'D2C & B2B food and beverage storefront for cafe-grade frappe powders, iced tea premixes, snacks, and seasonings.',
  },
  {
    id: 'gred',
    name: 'GRED Institute',
    category: 'EdTech',
    domain: 'gred.co.in',
    url: 'https://gred.co.in/',
    logo: gredLogo,
    logoClass: 'max-h-12 max-w-[140px]',
    about:
      'Online learning platform delivering job-ready courses in geospatial technology, GIS, remote sensing, and AI.',
  },
  {
    id: 'boostabrain',
    name: 'Boostabrain Academy',
    category: 'EdTech',
    domain: 'boostabrain.co.in',
    url: 'https://boostabrain.co.in/public/',
    logo: boostabrainLogo,
    logoClass: 'max-h-12 max-w-[130px]',
    about:
      'Competitive exam prep academy for UGC NET, CSIR NET & SET with live classes, study notes, and CBT mock tests.',
  },
  {
    id: 'messegy',
    name: 'Messegy Button Generator',
    category: 'SaaS & Tech',
    domain: 'messegy.com',
    url: 'https://messegy.com/whatsapp-button-generator/',
    logo: messegyLogo,
    logoClass: 'max-h-10 max-w-[160px]',
    about:
      'Interactive WhatsApp chat widget generator for customizing floating buttons and embedding scripts in one click.',
  },
  {
    id: 'sanlia',
    name: 'SANLIA Couture',
    category: 'D2C & E-Commerce',
    domain: 'sanliacouture.com',
    url: 'https://sanliacouture.com/',
    logo: sanliaLogo,
    logoClass: 'max-h-14 max-w-[155px]',
    about:
      'Luxury bespoke fashion house showcasing custom-made designer gowns, bridal wear, lehengas, and party couture.',
  },
]

const CATEGORIES = ['All', 'SaaS & Tech', 'Healthcare & Wellness', 'EdTech', 'D2C & E-Commerce']

const ProductionProjects = ({ onBackToPortfolio }) => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { isNamasteDev } = useTheme()

  const filteredProjects =
    selectedCategory === 'All'
      ? PRODUCTION_PROJECTS
      : PRODUCTION_PROJECTS.filter((p) => p.category === selectedCategory)

  const getCategoryCount = (cat) =>
    cat === 'All'
      ? PRODUCTION_PROJECTS.length
      : PRODUCTION_PROJECTS.filter((p) => p.category === cat).length

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  }

  return (
    <section
      id="production-projects"
      className="min-h-screen py-8 md:py-12 bg-transparent relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        className="absolute right-10 top-16 w-80 h-80 bg-[#e8dbff]/25 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute left-10 bottom-20 w-80 h-80 bg-[#cff5fc]/25 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-7 flex items-center justify-between gap-3"
        >
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-slate-700 hover:text-purple-600 font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border ${
              isNamasteDev
                ? 'bg-amber-500/15 border-amber-500/35 text-amber-400'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{PRODUCTION_PROJECTS.length} Live Platforms</span>
          </div>
        </motion.div>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/80 border border-purple-200 text-purple-700 text-[11px] font-extrabold uppercase tracking-wider mb-3">
            <FiActivity className="w-3.5 h-3.5" />
            <span>Client &amp; Production Work</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 tracking-tight">
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Production Projects
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl mx-auto font-medium">
            Live production websites and platforms I have worked on across SaaS, healthcare,
            edtech, D2C commerce, and luxury fashion.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-9"
          role="tablist"
          aria-label="Filter production projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white border-transparent shadow-md'
                    : 'bg-white/90 text-slate-700 border-slate-200/90 hover:border-purple-300 hover:text-purple-600'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    isActive
                      ? 'bg-black/15 text-current'
                      : isNamasteDev
                        ? 'bg-amber-500/15 text-amber-400'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {getCategoryCount(category)}
                </span>
              </button>
            )
          })}
        </motion.div>

        {/* 2-col mobile + zig-zag stagger on all screen sizes */}
        <motion.div
          key={selectedCategory}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 items-start pb-10"
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className={`group relative rounded-2xl p-2.5 sm:p-3.5 flex flex-col justify-between transition-all duration-300 border overflow-hidden ${
                index % 2 === 1 ? 'mt-6 sm:mt-8 lg:mt-12' : ''
              } ${
                isNamasteDev
                  ? 'bg-[#11131a]/95 border-white/10 hover:border-amber-500/70 shadow-[0_10px_30px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_45px_rgba(245,158,11,0.22)]'
                  : 'bg-white/95 border-slate-200/90 hover:border-purple-400 shadow-sm hover:shadow-2xl hover:shadow-purple-500/20'
              }`}
            >
              {/* Subtle Ambient Glow + Sheen Sweep on Hover */}
              <div
                className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  isNamasteDev
                    ? 'bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.14),transparent_65%)]'
                    : 'bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.10),transparent_65%)]'
                }`}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -inset-full w-[200%] h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 group-hover:translate-x-full transition-transform duration-700 ease-out"
                aria-hidden="true"
              />

              <div className="relative z-10">
                {/* Top Logo Banner Box */}
                <div
                  className={`h-20 sm:h-28 w-full rounded-xl mb-2.5 sm:mb-3.5 flex items-center justify-center px-2 sm:px-4 overflow-hidden border transition-all duration-300 ${
                    isNamasteDev
                      ? 'border-white/10 group-hover:border-amber-400/50'
                      : 'border-slate-200/70 group-hover:border-purple-300'
                  }`}
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, #ffffff 0%, #f1f5f9 100%)',
                  }}
                >
                  <img
                    src={project.logo}
                    alt={`${project.name} logo`}
                    className={`${project.logoClass} max-h-10 sm:max-h-none w-auto object-contain transition-transform duration-300 group-hover:scale-110`}
                    loading="lazy"
                  />
                </div>

                {/* Title */}
                <h2
                  className={`text-[13px] sm:text-base font-extrabold tracking-tight mb-1 sm:mb-1.5 line-clamp-2 transition-colors duration-300 ${
                    isNamasteDev
                      ? 'text-white group-hover:text-amber-400'
                      : 'text-slate-900 group-hover:text-purple-600'
                  }`}
                >
                  {project.name}
                </h2>

                {/* Concise About Description — hidden on smallest screens, shown from xs up */}
                <p
                  className={`text-[11px] sm:text-xs leading-relaxed mb-2.5 sm:mb-3.5 line-clamp-3 transition-colors duration-300 ${
                    isNamasteDev
                      ? 'text-slate-400 group-hover:text-slate-300'
                      : 'text-slate-600 group-hover:text-slate-700'
                  }`}
                >
                  {project.about}
                </p>
              </div>

              <div className="relative z-10">
                {/* Meta Row: Domain & Live Status */}
                <div
                  className={`flex items-center justify-between gap-1 text-[10px] sm:text-[11px] font-medium mb-2 sm:mb-3 px-0.5 ${
                    isNamasteDev ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  <span className="inline-flex items-center gap-1 truncate">
                    <FiGlobe className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0 opacity-80" />
                    <span className="truncate">{project.domain}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 shrink-0 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:animate-ping" />
                    <span className={`hidden sm:inline ${isNamasteDev ? 'text-slate-300' : 'text-slate-700'}`}>
                      {project.category.split(' ')[0]}
                    </span>
                  </span>
                </div>

                {/* CTA Button */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-between pl-3 sm:pl-4 pr-1 sm:pr-1.5 py-1 sm:py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold transition-all duration-300 active:scale-[0.98] ${
                    isNamasteDev
                      ? 'bg-[#1a1510] border-amber-500/35 text-amber-400 group-hover:bg-amber-500/20 group-hover:border-amber-400/75'
                      : 'bg-purple-50/70 border-purple-200 text-purple-700 group-hover:bg-purple-100/90 group-hover:border-purple-300'
                  }`}
                >
                  <span>Visit</span>
                  <span
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 ${
                      isNamasteDev
                        ? 'bg-amber-500 text-black shadow-sm shadow-amber-500/40'
                        : 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-sm'
                    }`}
                  >
                    <FiArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ProductionProjects
