import { useState } from 'react'
import { motion } from 'framer-motion'
import profileImage from '@assets/1757647829086.jpg'
import { FiDownload } from 'react-icons/fi'
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostman
} from 'react-icons/si'

const technologies = [
  { name: 'React', icon: SiReact, color: '#00D8FF', bg: 'hover:border-cyan-400 hover:shadow-cyan-400/30' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF', bg: 'hover:border-white hover:shadow-white/30' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', bg: 'hover:border-yellow-400 hover:shadow-yellow-400/30' },
  { name: 'HTML5', icon: SiHtml5, color: '#FF5722', bg: 'hover:border-orange-500 hover:shadow-orange-500/30' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', bg: 'hover:border-sky-400 hover:shadow-sky-400/30' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#22C55E', bg: 'hover:border-green-400 hover:shadow-green-400/30' },
  { name: 'Express', icon: SiExpress, color: '#F1F5F9', bg: 'hover:border-slate-300 hover:shadow-slate-300/30' },
  { name: 'Postman', icon: SiPostman, color: '#FF6C37', bg: 'hover:border-orange-500 hover:shadow-orange-500/30' }
]

const About = () => {
  const [hoveredTech, setHoveredTech] = useState(null)

  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = '/BALWANT_resume.pdf'
    link.download = 'BALWANT_resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  return (
    <motion.section
      id="about"
      className="py-12 md:py-14 bg-transparent relative overflow-hidden scroll-mt-16"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
    >
      {/* Soft Ambient Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-[#e8dbff]/25 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-[#cbfbf1]/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 md:mb-10">
          <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 tracking-tight" variants={fadeUp}>
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              About Me
            </span>
          </motion.h2>
          <motion.div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto rounded-full" variants={fadeUp}></motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div className="space-y-5" variants={container}>
            <motion.div className="space-y-4 text-center lg:text-left" variants={fadeUp}>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Hello! I'm <span className="bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent font-extrabold">Balwant Kiraula</span>
              </h3>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                Frontend Developer with hands-on experience in building responsive, user-friendly
                web applications using <span className="font-bold text-purple-600">Next.js</span>,{' '}
                <span className="font-bold text-purple-600">React.js</span>,{' '}
                <span className="font-bold text-purple-600">JavaScript</span>, and{' '}
                <span className="font-bold text-purple-600">Tailwind CSS</span>.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                I'm highly skilled in transforming Figma designs into pixel-perfect, responsive UI,
                developing robust reusable components, and integrating REST APIs. I am passionate
                about writing clean code, optimizing performance, and delivering exceptionally smooth
                user experiences while continuously learning modern frontend technologies.
              </p>
            </motion.div>

            {/* Personality Traits */}
            <motion.div className="space-y-2.5" variants={fadeUp}>
              <h4 className="text-base sm:text-lg font-bold text-slate-800 text-center lg:text-left">What drives me:</h4>
              <div className="flex flex-wrap gap-2 sm:gap-2.5 justify-center lg:justify-start">
                {['Problem Solver', 'Team Player', 'Continuous Learner', 'Detail Oriented', 'Creative Thinker'].map((trait, index) => (
                  <motion.span
                    key={index}
                    className="px-3.5 py-1.5 bg-white/60 text-purple-700 border border-purple-100 rounded-full text-xs sm:text-sm font-semibold shadow-sm"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Resume Download Button */}
            <motion.div className="pt-2 flex justify-center lg:justify-start" variants={fadeUp}>
              <motion.button
                onClick={handleDownloadResume}
                className="group relative inline-flex items-center px-7 py-3 sm:px-8 sm:py-3.5 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold rounded-full shadow-md hover:shadow-purple-500/20 text-sm sm:text-base"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiDownload className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:translate-y-0.5 transition-transform" />
                Download Resume
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column - Large Profile Image with Circular Technology Orbit & Stats */}
          <motion.div className="space-y-6 w-full max-w-full overflow-visible" variants={container}>
            {/* Circular Orbiting Technologies Container with Large Image */}
            <motion.div className="relative flex items-center justify-center py-2" variants={fadeUp}>
              {/* Outer Orbit Track Container (Original Width Restored) */}
              <div className="relative w-[280px] h-[280px] min-[380px]:w-[320px] min-[380px]:h-[320px] sm:w-[390px] sm:h-[390px] md:w-[440px] md:h-[440px] flex items-center justify-center">

                {/* Orbit Guideline Ring SVG */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 500">
                  {/* Outer glowing orbital path */}
                  <circle
                    cx="250"
                    cy="250"
                    r="238"
                    fill="none"
                    stroke="url(#orbitGradient)"
                    strokeWidth="2"
                    strokeDasharray="7 7"
                    className="opacity-60"
                  />
                  {/* Secondary inner ring */}
                  <circle
                    cx="250"
                    cy="250"
                    r="200"
                    fill="none"
                    stroke="rgba(245, 158, 11, 0.18)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <defs>
                    <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Rotating Orbit Layer with Technologies (Rendered on top with z-30) */}
                <motion.div
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 32,
                    ease: 'linear',
                    repeat: Infinity
                  }}
                >
                  {technologies.map((tech, index) => {
                    const total = technologies.length
                    const angle = (index / total) * 2 * Math.PI
                    const radius = 48
                    const left = 50 + radius * Math.cos(angle)
                    const top = 50 + radius * Math.sin(angle)
                    const IconComponent = tech.icon

                    return (
                      <div
                        key={tech.name}
                        className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-30"
                        style={{ left: `${left}%`, top: `${top}%` }}
                      >
                        {/* Counter-rotate each icon so it always stays upright */}
                        <motion.div
                          animate={{ rotate: -360 }}
                          transition={{
                            duration: 32,
                            ease: 'linear',
                            repeat: Infinity
                          }}
                        >
                          <motion.div
                            className={`group relative w-8 h-8 min-[380px]:w-10 min-[380px]:h-10 sm:w-13 sm:h-13 md:w-14 md:h-14 bg-[#111625] dark:bg-[#111625] rounded-xl sm:rounded-2xl shadow-2xl border border-slate-700/90 hover:border-amber-400 flex items-center justify-center cursor-pointer transition-all duration-300 ${tech.bg}`}
                            whileHover={{ scale: 1.25, zIndex: 50 }}
                            onHoverStart={() => setHoveredTech(tech.name)}
                            onHoverEnd={() => setHoveredTech(null)}
                            style={{
                              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.65)'
                            }}
                          >
                            <IconComponent
                              className="text-base min-[380px]:text-lg sm:text-2xl md:text-3xl transition-transform duration-300 group-hover:scale-110 drop-shadow-md"
                              style={{ color: tech.color }}
                            />

                            {/* Tech Name Tooltip */}
                            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-slate-950/95 border border-slate-700/80 text-white text-[10px] sm:text-[11px] font-bold rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl z-50">
                              {tech.name}
                            </span>
                          </motion.div>
                        </motion.div>
                      </div>
                    )
                  })}
                </motion.div>

                {/* Big Center Profile Image (Original dimensions preserved) */}
                <div className="relative z-10 w-48 h-48 min-[380px]:w-56 min-[380px]:h-56 sm:w-68 sm:h-68 md:w-[300px] md:h-[300px] rounded-[1.5rem] sm:rounded-[2.25rem] overflow-hidden shadow-2xl border-4 sm:border-6 border-white/90 bg-white/40 backdrop-blur-sm group">
                  <img
                    src={profileImage}
                    alt="Balwant Kiraula"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle inner highlight */}
                  <div className="absolute inset-0 rounded-[1.5rem] sm:rounded-[2.25rem] ring-1 ring-inset ring-black/5 pointer-events-none" />
                </div>

              </div>
            </motion.div>

            {/* Quick Stats Grid with Unique Colors */}
            <motion.div className="grid grid-cols-2 gap-2.5 sm:gap-4 w-full" variants={container}>
              {[
                {
                  value: 'Entry Level',
                  label: 'Experience Level',
                  color: 'text-purple-600',
                  bg: 'bg-gradient-to-br from-white/95 via-purple-50/65 to-indigo-50/45',
                  border: 'border-purple-200/90 hover:border-purple-400',
                  shadow: 'hover:shadow-purple-500/15'
                },
                {
                  value: '15+',
                  label: 'Projects Completed',
                  color: 'text-pink-600',
                  bg: 'bg-gradient-to-br from-white/95 via-pink-50/65 to-rose-50/45',
                  border: 'border-pink-200/90 hover:border-pink-400',
                  shadow: 'hover:shadow-pink-500/15'
                },
                {
                  value: 'React & Next',
                  label: 'Core Specialization',
                  color: 'text-cyan-600',
                  bg: 'bg-gradient-to-br from-white/95 via-cyan-50/65 to-blue-50/45',
                  border: 'border-cyan-200/90 hover:border-cyan-400',
                  shadow: 'hover:shadow-cyan-500/15'
                },
                {
                  value: 'Fast Adaptability',
                  label: 'Growth Mindset',
                  color: 'text-amber-600',
                  bg: 'bg-gradient-to-br from-white/95 via-amber-50/65 to-orange-50/45',
                  border: 'border-amber-200/90 hover:border-amber-400',
                  shadow: 'hover:shadow-amber-500/15'
                }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className={`${stat.bg} ${stat.border} border rounded-2xl p-3 sm:p-5 text-center shadow-md hover:shadow-xl ${stat.shadow} backdrop-blur-md transition-all duration-300`}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04, y: -3 }}
                >
                  <div className={`text-lg min-[380px]:text-xl sm:text-2xl md:text-3xl font-extrabold ${stat.color} mb-0.5 sm:mb-1 tracking-tight`}>
                    {stat.value}
                  </div>
                  <div className="text-slate-600 font-bold text-[11px] sm:text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}

export default About
