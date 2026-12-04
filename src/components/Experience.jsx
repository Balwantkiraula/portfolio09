import { motion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin, FiCheck } from 'react-icons/fi'

const Experience = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12 } }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  const experiences = [
    {
      position: "Frontend Developer",
      company: "BLAZYNC TECHNOLOGIES",
      duration: "May 2026 – Present",
      location: "Remote",
      current: true,
      cardBg: "bg-gradient-to-br from-white/95 via-purple-50/65 to-indigo-50/45",
      borderColor: "border-purple-200/90 hover:border-purple-400",
      shadowGlow: "hover:shadow-2xl hover:shadow-purple-500/20",
      iconBg: "bg-gradient-to-tr from-purple-600 via-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30",
      accentText: "text-purple-600",
      badgeClass: "bg-purple-100/90 text-purple-700 border-purple-200",
      checkIconBg: "bg-purple-100 text-purple-600 border-purple-200 group-hover/item:bg-purple-600 group-hover/item:text-white",
      pillClass: "bg-white/90 text-purple-800 border-purple-200 hover:border-purple-400 hover:bg-white hover:text-purple-900 hover:shadow-sm",
      achievements: [
        "Shipped production web frontends across SaaS/AI automation, Healthcare telemedicine, EdTech LMS, and D2C e-commerce using Next.js App Router & React.js.",
        "Architected full-featured EdTech & LMS portals with live classes, video lessons, mind maps, CBT mock tests, student dashboards, and automated certificates.",
        "Engineered secure OTP-based authentication, JWT session handling, protected routes, and role-based access control (RBAC) across client applications.",
        "Built interactive SaaS tools and storefronts — including customizable live-preview embed widgets, telemedicine & wellness portals, and D2C/B2B commerce UIs.",
        "Integrated RESTful APIs via Axios with Redux Toolkit state management and modular service layers for scalable, production-grade performance."
      ],
      tech: ['Next.js', 'React.js', 'Redux Toolkit', 'Axios', 'JWT / RBAC', 'REST APIs', 'Tailwind CSS', 'Git']
    },
    {
      position: "Frontend Developer Intern",
      company: "NURA9",
      duration: "Sep 2024 – Jan 2025",
      location: "Remote",
      current: false,
      cardBg: "bg-gradient-to-br from-white/95 via-cyan-50/65 to-blue-50/45",
      borderColor: "border-cyan-200/90 hover:border-cyan-400",
      shadowGlow: "hover:shadow-2xl hover:shadow-cyan-500/20",
      iconBg: "bg-gradient-to-tr from-cyan-500 via-cyan-400 to-blue-600 text-white shadow-lg shadow-cyan-500/30",
      accentText: "text-cyan-600",
      badgeClass: "bg-cyan-100/90 text-cyan-700 border-cyan-200",
      checkIconBg: "bg-cyan-100 text-cyan-600 border-cyan-200 group-hover/item:bg-cyan-600 group-hover/item:text-white",
      pillClass: "bg-white/90 text-cyan-800 border-cyan-200 hover:border-cyan-400 hover:bg-white hover:text-cyan-900 hover:shadow-sm",
      achievements: [
        "Converted complex Figma design files into functional, pixel-perfect, responsive React components.",
        "Implemented seamless client-side navigation using React Router to enhance application speed and UX.",
        "Engineered scalable and maintainable UI architecture utilizing Tailwind CSS across all device breakpoints.",
        "Developed custom toast notification systems and interactive micro-animations for real-time user feedback.",
        "Optimized frontend rendering performance and ensured smooth cross-device accessibility and compatibility."
      ],
      tech: ['React.js', 'React Router', 'Tailwind CSS', 'Figma', 'JavaScript', 'CSS3', 'Responsive UI']
    }
  ]

  return (
    <motion.section
      id="experience"
      className="py-16 md:py-20 bg-transparent relative overflow-hidden scroll-mt-20"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={container}
    >
      {/* Background Soft Ambient Glow */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-[#cff5fc]/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-[#e8dbff]/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-14">
          <motion.h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight" variants={fadeUp}>
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Work Experience
            </span>
          </motion.h2>
          <motion.p className="text-slate-600 font-medium text-base max-w-2xl mx-auto mb-4" variants={fadeUp}>
            Hands-on professional experience building scalable frontend web applications and interactive user interfaces.
          </motion.p>
          <motion.div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto rounded-full" variants={fadeUp}></motion.div>
        </div>

        {/* 2-Column Side-by-Side Grid */}
        <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch" variants={container}>
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`${exp.cardBg} backdrop-blur-md rounded-3xl border ${exp.borderColor} shadow-md ${exp.shadowGlow} transition-all duration-300 p-4 sm:p-6 md:p-8 flex flex-col justify-between relative group cursor-pointer overflow-hidden`}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            >
              {/* Subtle dynamic sheen light sweep on hover */}
              <div className="absolute -inset-full w-[200%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 pointer-events-none group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              <div className="relative z-10">
                {/* Header Row: Position + Badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-13 h-13 rounded-2xl ${exp.iconBg} flex items-center justify-center shrink-0 group-hover:scale-115 group-hover:rotate-6 transition-all duration-300`}>
                      <FiBriefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-slate-950 transition-colors">
                        {exp.position}
                      </h3>
                      <p className={`text-sm font-bold ${exp.accentText}`}>
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`inline-flex items-center px-3 py-1 text-xs font-bold rounded-full shrink-0 border shadow-2xs group-hover:scale-105 transition-transform duration-200 ${exp.badgeClass}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${exp.current ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
                    {exp.current ? 'Present' : 'Completed'}
                  </span>
                </div>

                {/* Meta Details: Duration & Location */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium mb-5 pb-3.5 border-b border-black/5">
                  <span className="flex items-center gap-1.5 bg-white/80 px-2.5 py-1 rounded-lg border border-slate-200/80 shadow-2xs font-semibold group-hover:bg-white transition-colors">
                    <FiCalendar className={`w-3.5 h-3.5 ${exp.accentText}`} />
                    {exp.duration}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="flex items-center gap-1.5 bg-white/80 px-2.5 py-1 rounded-lg border border-slate-200/80 shadow-2xs font-semibold group-hover:bg-white transition-colors">
                    <FiMapPin className="w-3.5 h-3.5 text-slate-500" />
                    {exp.location}
                  </span>
                </div>

                {/* Achievements Clean Bullet List */}
                <div className="mb-6">
                  <h4 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-3 group-hover:text-slate-700 transition-colors">
                    Key Highlights &amp; Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed group/item p-1.5 rounded-xl hover:bg-white/80 hover:shadow-2xs transition-all duration-200"
                      >
                        <span className={`w-4.5 h-4.5 rounded-full ${exp.checkIconBg} flex items-center justify-center shrink-0 mt-0.5 border shadow-2xs transition-all duration-200 group-hover/item:scale-115`}>
                          <FiCheck className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span className="text-slate-700 transition-colors">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Used Footer */}
              <div className="pt-4 border-t border-black/5 mt-auto relative z-10">
                <h4 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((skill, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 ${exp.pillClass} font-bold border rounded-lg text-xs shadow-2xs transition-all duration-200 cursor-default hover:scale-110 hover:-translate-y-0.5`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Experience
