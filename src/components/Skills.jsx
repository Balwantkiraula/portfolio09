import { motion } from 'framer-motion'
import { 
  FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaGitAlt, FaNpm, FaNodeJs, FaRobot, FaGithub
} from 'react-icons/fa'
import { 
  SiNextdotjs, SiRedux, SiReactrouter, SiTailwindcss, SiVite, SiFirebase, 
  SiExpress, SiMongodb, SiTypescript, SiPostman
} from 'react-icons/si'
import { FiLink, FiCode, FiLayers, FiShield, FiCpu, FiLayout, FiCheckCircle } from 'react-icons/fi'

const Skills = () => {
  const row1 = [
    { name: 'React.js', icon: <FaReact className="text-[#61dafb]" /> },
    { name: 'Next.js', icon: <SiNextdotjs className="text-slate-900" /> },
    { name: 'JavaScript (ES6+)', icon: <FaJsSquare className="text-[#f7df1e]" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#38b2ac]" /> },
    { name: 'Redux Toolkit', icon: <SiRedux className="text-[#764abc]" /> },
    { name: 'HTML5', icon: <FaHtml5 className="text-[#e34f26]" /> },
    { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572b6]" /> },
    { name: 'TypeScript', icon: <SiTypescript className="text-[#3178c6]" /> },
    { name: 'React Router', icon: <SiReactrouter className="text-[#ca4245]" /> },
    { name: 'Vite', icon: <SiVite className="text-[#646cff]" /> },
    { name: 'Context API', icon: <FiLayers className="text-purple-500" /> },
    { name: 'JSX', icon: <FiCode className="text-cyan-500" /> }
  ]

  const row2 = [
    { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" /> },
    { name: 'Express.js', icon: <SiExpress className="text-slate-800" /> },
    { name: 'REST APIs', icon: <FiLink className="text-cyan-600" /> },
    { name: 'MongoDB', icon: <SiMongodb className="text-[#47a248]" /> },
    { name: 'Firebase Auth & DB', icon: <SiFirebase className="text-[#ffca28]" /> },
    { name: 'Git', icon: <FaGitAlt className="text-[#f05032]" /> },
    { name: 'GitHub', icon: <FaGithub className="text-slate-800" /> },
    { name: 'Axios', icon: <FiLink className="text-indigo-500" /> },
    { name: 'npm', icon: <FaNpm className="text-[#cb3837]" /> },
    { name: 'Cursor AI', icon: <FaRobot className="text-slate-700" /> },
    { name: 'Postman', icon: <SiPostman className="text-[#ff6c37]" /> }
  ]

  const row3 = [
    { name: 'Reusable Components', icon: <FiLayers className="text-blue-500" /> },
    { name: 'React Hooks', icon: <FaReact className="text-cyan-500" /> },
    { name: 'State Management', icon: <FiCpu className="text-purple-500" /> },
    { name: 'Code Splitting', icon: <FiCode className="text-amber-500" /> },
    { name: 'Responsive Web Design', icon: <FiLayout className="text-emerald-500" /> },
    { name: 'Pure Components', icon: <FiCheckCircle className="text-indigo-500" /> },
    { name: 'Custom Hooks', icon: <FaReact className="text-pink-500" /> },
    { name: 'Performance Optimization', icon: <FiCpu className="text-cyan-600" /> },
    { name: 'Component Lifecycle', icon: <FiLayers className="text-orange-500" /> },
    { name: 'UI/UX Alignment', icon: <FiLayout className="text-purple-600" /> }
  ]

  const row4 = [
    { name: 'Authentication & JWT', icon: <FiShield className="text-emerald-500" /> },
    { name: 'Protected Routes', icon: <FiShield className="text-purple-500" /> },
    { name: 'Role-Based Access Control', icon: <FiShield className="text-blue-500" /> },
    { name: 'Error Handling', icon: <FiCode className="text-rose-500" /> },
    { name: 'Cross-Browser Compatibility', icon: <FiLayout className="text-indigo-500" /> },
    { name: 'API Service Layer', icon: <FiLink className="text-teal-500" /> },
    { name: 'Modular Architecture', icon: <FiLayers className="text-amber-500" /> },
    { name: 'Toast Notifications', icon: <FiCheckCircle className="text-pink-500" /> },
    { name: 'CI/CD Automation', icon: <FiCpu className="text-purple-500" /> }
  ]

  const duplicatedRow1 = [...row1, ...row1]
  const duplicatedRow2 = [...row2, ...row2]
  const duplicatedRow3 = [...row3, ...row3]
  const duplicatedRow4 = [...row4, ...row4]

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  return (
    <motion.section 
      id="skills" 
      className="py-20 bg-transparent relative overflow-hidden scroll-mt-20" 
      initial="hidden" 
      whileInView="show" 
      viewport={{ once: true, amount: 0.15 }} 
      variants={container}
    >
      {/* Ambient background glow */}
      <div className="absolute right-10 top-1/3 w-80 h-80 bg-[#ffeae5]/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <motion.h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight" variants={fadeUp}>
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </motion.h2>
          <motion.p className="text-base text-slate-600 max-w-2xl mx-auto font-medium mb-4" variants={fadeUp}>
            Technologies, libraries, frontend architecture concepts, and engineering tools I work with.
          </motion.p>
          <motion.div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto rounded-full" variants={fadeUp}></motion.div>
        </div>
      </div>

      {/* Multi-Row Horizontal Auto-Scrolling Individual Skills */}
      <div className="relative w-full overflow-hidden py-2 space-y-3.5">
        {/* Left & Right Smooth Edge Fade Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 md:w-40 bg-gradient-to-r from-[#fff0ea] via-[#f4f0ff]/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 md:w-40 bg-gradient-to-l from-[#eefafd] via-[#f4f0ff]/80 to-transparent z-20 pointer-events-none" />

        {/* Row 1: Frontend & Core (Scrolls Left) */}
        <div className="animate-marquee-scroll-fast flex gap-3.5 items-center w-max px-4">
          {duplicatedRow1.map((item, idx) => (
            <div 
              key={`r1-${idx}`}
              className="px-4 py-2.5 bg-white hover:bg-white text-slate-800 font-semibold rounded-xl md:rounded-2xl border border-gray-200 hover:border-purple-400 hover:text-purple-600 shadow-2xs hover:shadow-md transition-all duration-200 flex items-center gap-2.5 text-xs md:text-sm whitespace-nowrap cursor-default group hover:scale-105"
            >
              <span className="text-base md:text-lg group-hover:scale-110 transition-transform duration-200">{item.icon}</span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        {/* Row 2: Tools, Backend & APIs (Scrolls Right) */}
        <div className="animate-marquee-reverse-fast flex gap-3.5 items-center w-max px-4">
          {duplicatedRow2.map((item, idx) => (
            <div 
              key={`r2-${idx}`}
              className="px-4 py-2.5 bg-white hover:bg-white text-slate-800 font-semibold rounded-xl md:rounded-2xl border border-gray-200 hover:border-cyan-400 hover:text-cyan-700 shadow-2xs hover:shadow-md transition-all duration-200 flex items-center gap-2.5 text-xs md:text-sm whitespace-nowrap cursor-default group hover:scale-105"
            >
              <span className="text-base md:text-lg group-hover:scale-110 transition-transform duration-200">{item.icon}</span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        {/* Row 3: Architecture & Performance (Scrolls Left) */}
        <div className="animate-marquee-scroll flex gap-3.5 items-center w-max px-4">
          {duplicatedRow3.map((item, idx) => (
            <div 
              key={`r3-${idx}`}
              className="px-4 py-2.5 bg-white hover:bg-white text-slate-800 font-semibold rounded-xl md:rounded-2xl border border-gray-200 hover:border-pink-400 hover:text-pink-600 shadow-2xs hover:shadow-md transition-all duration-200 flex items-center gap-2.5 text-xs md:text-sm whitespace-nowrap cursor-default group hover:scale-105"
            >
              <span className="text-base md:text-lg group-hover:scale-110 transition-transform duration-200">{item.icon}</span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        {/* Row 4: Engineering & Security Best Practices (Scrolls Right) */}
        <div className="animate-marquee-reverse flex gap-3.5 items-center w-max px-4">
          {duplicatedRow4.map((item, idx) => (
            <div 
              key={`r4-${idx}`}
              className="px-4 py-2.5 bg-white hover:bg-white text-slate-800 font-semibold rounded-xl md:rounded-2xl border border-gray-200 hover:border-emerald-400 hover:text-emerald-700 shadow-2xs hover:shadow-md transition-all duration-200 flex items-center gap-2.5 text-xs md:text-sm whitespace-nowrap cursor-default group hover:scale-105"
            >
              <span className="text-base md:text-lg group-hover:scale-110 transition-transform duration-200">{item.icon}</span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Skills
