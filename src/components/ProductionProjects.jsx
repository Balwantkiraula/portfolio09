import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowUpRight, FiGlobe, FiActivity } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

import blazyncLogo    from '../assets/production-logos/blazync.webp'
import myayushLogo    from '../assets/production-logos/myayushclinic.png'
import manas360Logo   from '../assets/production-logos/manas360.png'
import frappikLogo    from '../assets/production-logos/frappik.png'
import gredLogo       from '../assets/production-logos/gred.png'
import boostabrainLogo from '../assets/production-logos/boostabrain.webp'
import messegyLogo    from '../assets/production-logos/messegy.png'
import sanliaLogo     from '../assets/production-logos/sanlia.png'

void motion

const PRODUCTION_PROJECTS = [
  {
    id: 'blazync',
    name: 'Blazync Technologies',
    category: 'SaaS & Tech',
    focus: 'AI & SaaS Platform',
    domain: 'blazync.com',
    url: 'https://blazync.com/',
    logo: blazyncLogo,
    logoClass: 'max-h-9 max-w-[160px]',
    about: 'AI automation & custom software — high-performance web apps, AI agents, and cloud platforms.',
  },
  {
    id: 'myayushclinic',
    name: 'MyAyushClinic',
    category: 'Healthcare & Wellness',
    focus: 'Telemedicine Portal',
    domain: 'myayushclinic.com',
    url: 'https://myayushclinic.com/home',
    logo: myayushLogo,
    logoClass: 'max-h-12 max-w-[120px] scale-110',
    about: 'AI-powered AYUSH telemedicine platform connecting patients with verified holistic doctors.',
  },
  {
    id: 'manas360',
    name: 'MANAS360',
    category: 'Healthcare & Wellness',
    focus: 'Wellness Ecosystem',
    domain: 'manas360.com',
    url: 'https://manas360.com/landing',
    logo: manas360Logo,
    logoClass: 'max-h-11 max-w-[105px]',
    about: 'Digital mental wellness ecosystem for confidential therapy and self-care tools.',
  },
  {
    id: 'frappik',
    name: 'Frappik',
    category: 'D2C & E-Commerce',
    focus: 'D2C & B2B Commerce',
    domain: 'frappik.com',
    url: 'https://frappik.com/',
    logo: frappikLogo,
    logoClass: 'max-h-11 max-w-[140px]',
    about: 'D2C & B2B brand for cafe-grade frappe powders, iced teas, snacks, and seasonings.',
  },
  {
    id: 'gred',
    name: 'GRED Institute',
    category: 'EdTech',
    focus: 'EdTech & Skill Courses',
    domain: 'gred.co.in',
    url: 'https://gred.co.in/',
    logo: gredLogo,
    logoClass: 'max-h-11 max-w-[135px]',
    about: 'Job-ready skill courses in GIS, geospatial tech, remote sensing, and AI.',
  },
  {
    id: 'boostabrain',
    name: 'Boostabrain Academy',
    category: 'EdTech',
    focus: 'LMS & CBT Mock Tests',
    domain: 'boostabrain.co.in',
    url: 'https://boostabrain.co.in/public/',
    logo: boostabrainLogo,
    logoClass: 'max-h-11 max-w-[125px]',
    about: 'UGC NET, CSIR NET & SET prep with live classes, mind maps, and CBT mock tests.',
  },
  {
    id: 'messegy',
    name: 'Messegy Button Gen',
    category: 'SaaS & Tech',
    focus: 'Interactive SaaS Tool',
    domain: 'messegy.com',
    url: 'https://messegy.com/whatsapp-button-generator/',
    logo: messegyLogo,
    logoClass: 'max-h-9 max-w-[155px]',
    about: 'WhatsApp chat widget generator — customize, preview, and embed in one click.',
  },
  {
    id: 'sanlia',
    name: 'SANLIA Couture',
    category: 'D2C & E-Commerce',
    focus: 'Luxury Storefront',
    domain: 'sanliacouture.com',
    url: 'https://sanliacouture.com/',
    logo: sanliaLogo,
    logoClass: 'max-h-12 max-w-[150px]',
    about: 'Luxury bespoke fashion — designer gowns, bridal wear, lehengas, and couture.',
  },
]

const CATEGORIES = ['All', 'SaaS & Tech', 'Healthcare & Wellness', 'EdTech', 'D2C & E-Commerce']

/* ─── Individual Project Card ─────────────────────────────────────────── */
const ProjectCard = ({ project, index, isNamasteDev }) => (
  <motion.article
    variants={{
      hidden: { opacity: 0, y: 18 },
      show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
    }}
    whileHover={{ y: -7, scale: 1.025 }}
    transition={{ type: 'spring', stiffness: 380, damping: 22 }}
    /* Zig-zag: even-index cards at the top, odd-index shift down */
    style={{ marginTop: index % 2 === 1 ? 'clamp(20px, 6vw, 48px)' : '0' }}
    className={`group relative rounded-[18px] flex flex-col overflow-hidden border transition-all duration-300 ${
      isNamasteDev
        ? 'bg-[#11131a] border-white/[0.08] hover:border-amber-400/60 shadow-[0_8px_28px_rgba(0,0,0,0.5)] hover:shadow-[0_18px_42px_rgba(245,158,11,0.2)]'
        : 'bg-white border-slate-200/80 hover:border-purple-300 shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_14px_38px_rgba(139,92,246,0.18)]'
    }`}
  >
    {/* Hover glow overlay */}
    <div
      className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[18px] ${
        isNamasteDev
          ? 'bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.13),transparent_60%)]'
          : 'bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.09),transparent_60%)]'
      }`}
      aria-hidden="true"
    />
    {/* Sheen sweep */}
    <div
      className="pointer-events-none absolute -inset-full w-[200%] h-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent -skew-x-12 group-hover:translate-x-full transition-transform duration-700 ease-out"
      aria-hidden="true"
    />

    {/* ── Logo thumbnail ── */}
    <div
      className={`relative w-full overflow-hidden border-b transition-colors duration-300 ${
        isNamasteDev ? 'border-white/[0.07] group-hover:border-amber-400/30' : 'border-slate-100 group-hover:border-purple-200/70'
      }`}
      style={{
        paddingTop: '62%', /* ~16:10 aspect ratio */
        background: 'radial-gradient(circle at 50% 50%, #fff 0%, #f1f5f9 100%)',
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-4">
        <img
          src={project.logo}
          alt={`${project.name} logo`}
          className={`${project.logoClass} w-auto object-contain transition-transform duration-350 group-hover:scale-108`}
          loading="lazy"
        />
      </div>
    </div>

    {/* ── Card body ── */}
    <div className="flex flex-col flex-1 p-3 sm:p-4">
      {/* Compact category/focus tag */}
      <span
        className={`inline-block self-start px-2 py-0.5 rounded-md text-[9.5px] sm:text-[10px] font-bold tracking-wide mb-1.5 border ${
          isNamasteDev
            ? 'bg-amber-500/10 border-amber-500/25 text-amber-300'
            : 'bg-purple-50 border-purple-200/80 text-purple-700'
        }`}
      >
        {project.focus}
      </span>

      {/* Title */}
      <h2
        className={`font-extrabold tracking-tight leading-snug mb-1 transition-colors duration-300
          text-[13px] xs:text-[14px] sm:text-[15px]
          ${isNamasteDev ? 'text-white group-hover:text-amber-400' : 'text-slate-900 group-hover:text-purple-600'}`}
      >
        {project.name}
      </h2>

      {/* Description */}
      <p
        className={`leading-relaxed line-clamp-2 flex-1 mb-3 transition-colors duration-300
          text-[11px] xs:text-[11.5px] sm:text-xs
          ${isNamasteDev ? 'text-slate-400 group-hover:text-slate-300' : 'text-slate-500 group-hover:text-slate-600'}`}
      >
        {project.about}
      </p>

      {/* Meta row */}
      <div
        className={`flex items-center justify-between gap-1 mb-2.5 ${
          isNamasteDev ? 'text-slate-500' : 'text-slate-400'
        }`}
      >
        <span className="inline-flex items-center gap-1 truncate text-[10px] xs:text-[10.5px] font-medium">
          <FiGlobe className="w-2.5 h-2.5 shrink-0" />
          <span className="truncate">{project.domain}</span>
        </span>
        <span className="inline-flex items-center gap-1 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:animate-ping" />
          <span
            className={`text-[10px] font-semibold hidden xs:inline ${
              isNamasteDev ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Live
          </span>
        </span>
      </div>

      {/* CTA */}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-between rounded-xl border font-bold transition-all duration-300 active:scale-[0.97]
          pl-3 pr-1 py-1.5 text-[11px] xs:text-xs sm:pl-3.5 sm:py-2
          ${
            isNamasteDev
              ? 'bg-[#1b1710] border-amber-500/30 text-amber-400 group-hover:bg-amber-500/18 group-hover:border-amber-400/65'
              : 'bg-purple-50 border-purple-200 text-purple-700 group-hover:bg-purple-100 group-hover:border-purple-300'
          }`}
      >
        <span>Visit Site</span>
        <span
          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-115 group-hover:rotate-12 ${
            isNamasteDev
              ? 'bg-amber-500 text-black shadow-sm shadow-amber-500/40'
              : 'bg-gradient-to-br from-purple-600 to-cyan-500 text-white shadow-sm'
          }`}
        >
          <FiArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
        </span>
      </a>
    </div>
  </motion.article>
)

/* ─── Page ─────────────────────────────────────────────────────────────── */
const ProductionProjects = ({ onBackToPortfolio }) => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { isNamasteDev } = useTheme()

  const filtered =
    selectedCategory === 'All'
      ? PRODUCTION_PROJECTS
      : PRODUCTION_PROJECTS.filter((p) => p.category === selectedCategory)

  const count = (cat) =>
    cat === 'All'
      ? PRODUCTION_PROJECTS.length
      : PRODUCTION_PROJECTS.filter((p) => p.category === cat).length

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
  }

  return (
    <section
      id="production-projects"
      className="min-h-screen relative overflow-hidden py-6 md:py-12 pb-28 md:pb-16"
    >
      {/* Ambient glows */}
      <div className="absolute right-0 top-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute left-0 bottom-32 w-96 h-96 bg-cyan-300/15 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Top bar ── */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between gap-3 mb-5"
        >
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-slate-700 hover:text-purple-600 font-bold text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <FiArrowLeft className="w-3.5 h-3.5" />
            <span>Portfolio</span>
          </button>

          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold border ${
              isNamasteDev
                ? 'bg-amber-500/15 border-amber-500/35 text-amber-400'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {PRODUCTION_PROJECTS.length} Live Sites
          </div>
        </motion.div>

        {/* ── Page header ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100/80 border border-purple-200 text-purple-700 text-[11px] font-extrabold uppercase tracking-wider mb-3">
            <FiActivity className="w-3.5 h-3.5" />
            Client &amp; Production Work
          </div>

          <h1 className="text-3xl xs:text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Production Projects
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto font-medium">
            Live platforms I've built across SaaS, healthcare, edtech, D2C &amp; luxury fashion.
          </p>
        </motion.div>

        {/* ── Category filters — horizontal scroll on mobile ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="mb-7"
          role="tablist"
          aria-label="Filter by category"
        >
          {/* Wrapped pills — no scroll bar */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white border-transparent shadow-md'
                      : isNamasteDev
                        ? 'bg-white/8 text-slate-300 border-white/12 hover:border-amber-400/50 hover:text-amber-400'
                        : 'bg-white/90 text-slate-700 border-slate-200/90 hover:border-purple-300 hover:text-purple-600'
                  }`}
                >
                  {cat}
                  <span
                    className={`min-w-[18px] text-center px-1 py-0.5 rounded-full text-[10px] font-extrabold ${
                      active
                        ? 'bg-black/15'
                        : isNamasteDev
                          ? 'bg-white/10 text-amber-400'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count(cat)}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* ── Zig-Zag Card Grid ── */}
        {/* 2 cols on mobile, 4 cols on lg. items-start enables the zig-zag margins. */}
        <motion.div
          key={selectedCategory}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-3.5 sm:gap-5 lg:gap-6 items-start"
        >
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              isNamasteDev={isNamasteDev}
            />
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default ProductionProjects
