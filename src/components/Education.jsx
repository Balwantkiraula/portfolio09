import { motion } from 'framer-motion'
import { FiCalendar } from 'react-icons/fi'
import { FaGraduationCap, FaLaptopCode } from 'react-icons/fa'

const Education = () => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  const educationItems = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Amrapali Group of Institutes, Haldwani",
      duration: "2020 – 2022",
      cardBg: "bg-gradient-to-br from-white/95 via-purple-50/65 to-indigo-50/45",
      borderColor: "border-purple-200/90 hover:border-purple-400",
      shadowGlow: "hover:shadow-2xl hover:shadow-purple-500/20",
      icon: <FaGraduationCap className="w-6 h-6 text-white" />,
      iconBg: "bg-gradient-to-tr from-purple-600 via-purple-500 to-indigo-600 shadow-lg shadow-purple-500/30",
      accentText: "text-purple-600",
      badgeClass: "bg-purple-100/90 text-purple-700 border-purple-200",
      pillClass: "bg-white/90 text-purple-800 border-purple-200 hover:border-purple-400 hover:bg-white hover:text-purple-900 hover:shadow-sm",
      description: "Focused on core computer science subjects, application design, software engineering, databases, and programming methodologies.",
      highlights: ['Computer Science', 'Software Engineering', 'Database Systems', 'Algorithms']
    },
    {
      degree: "Frontend Development Training",
      institution: "Sharpener",
      duration: "Mar 2025 – Apr 2026",
      cardBg: "bg-gradient-to-br from-white/95 via-cyan-50/65 to-blue-50/45",
      borderColor: "border-cyan-200/90 hover:border-cyan-400",
      shadowGlow: "hover:shadow-2xl hover:shadow-cyan-500/20",
      icon: <FaLaptopCode className="w-6 h-6 text-white" />,
      iconBg: "bg-gradient-to-tr from-cyan-500 via-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/30",
      accentText: "text-cyan-600",
      badgeClass: "bg-cyan-100/90 text-cyan-700 border-cyan-200",
      pillClass: "bg-white/90 text-cyan-800 border-cyan-200 hover:border-cyan-400 hover:bg-white hover:text-cyan-900 hover:shadow-sm",
      description: "Intensive training in modern web engineering, specializing in clean JavaScript, responsive UI components, React structure, state architecture, and CSS systems.",
      highlights: ['React.js Structure', 'Modern JavaScript', 'State Architecture', 'UI/UX Systems']
    }
  ]

  return (
    <motion.section 
      id="education" 
      className="py-16 md:py-20 bg-transparent relative overflow-hidden scroll-mt-20"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
    >
      {/* Ambient soft background glow */}
      <div className="absolute left-10 top-1/3 w-80 h-80 bg-[#ffeae5]/25 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>
      <div className="absolute right-10 bottom-1/3 w-80 h-80 bg-[#e8dbff]/25 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-14">
          <motion.h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight" variants={fadeUp}>
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Education & Training
            </span>
          </motion.h2>
          <motion.p className="text-slate-600 font-medium text-base max-w-2xl mx-auto mb-4" variants={fadeUp}>
            Academic foundation and specialized professional frontend web engineering training.
          </motion.p>
          <motion.div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto rounded-full" variants={fadeUp}></motion.div>
        </div>

        {/* 2-Column Side-by-Side Single Row Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch" variants={container}>
          {educationItems.map((edu, index) => (
            <motion.div 
              key={index} 
              className={`${edu.cardBg} backdrop-blur-md rounded-3xl p-4 sm:p-6 md:p-8 shadow-md ${edu.shadowGlow} border ${edu.borderColor} transition-all duration-300 flex flex-col justify-between relative group cursor-pointer overflow-hidden`}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            >
              {/* Subtle dynamic sheen light sweep on hover */}
              <div className="absolute -inset-full w-[200%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 pointer-events-none group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              <div className="relative z-10">
                {/* Header with Icon and Degree Info */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-13 h-13 rounded-2xl ${edu.iconBg} flex items-center justify-center shrink-0 group-hover:scale-115 group-hover:rotate-6 transition-all duration-300`}>
                      {edu.icon}
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-slate-950 transition-colors">
                        {edu.degree}
                      </h3>
                      <p className={`text-sm font-bold ${edu.accentText}`}>
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Duration Row */}
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-4 pb-3.5 border-b border-black/5">
                  <span className={`inline-flex items-center px-2.5 py-1 ${edu.badgeClass} rounded-lg text-xs font-bold border shadow-2xs group-hover:scale-105 transition-transform duration-200`}>
                    <FiCalendar className="w-3.5 h-3.5 mr-1.5" />
                    {edu.duration}
                  </span>
                </div>

                {/* Description */}
                <p className="text-slate-700 text-sm sm:text-base font-medium leading-relaxed mb-6">
                  {edu.description}
                </p>
              </div>

              {/* Focus Areas Badges Footer */}
              <div className="pt-4 border-t border-black/5 mt-auto relative z-10">
                <h4 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                  Core Focus Areas
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {edu.highlights.map((highlight, idx) => (
                    <span 
                      key={idx}
                      className={`px-2.5 py-1 ${edu.pillClass} font-bold border rounded-lg text-xs shadow-2xs transition-all duration-200 cursor-default hover:scale-110 hover:-translate-y-0.5`}
                    >
                      {highlight}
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

export default Education
