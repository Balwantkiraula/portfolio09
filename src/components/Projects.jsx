import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiShoppingCart, FiMessageSquare, FiBarChart2, FiCheckSquare } from 'react-icons/fi'
import { FaRocket } from 'react-icons/fa'

import shopeeImg from '../assets/projects/shopee.jpg'
import chatbotImg from '../assets/projects/chatbot.jpg'
import dashboardImg from '../assets/projects/dashboard.jpg'
import taskmanagerImg from '../assets/projects/taskmanager.jpg'
import saaslandingImg from '../assets/projects/saaslanding.jpg'

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Shopee E-commerce Website',
      category: 'E-Commerce Platform',
      description: 'A fully functional, responsive e-commerce application built with React.js. Features global state management via the Context API, Firebase Authentication, real-time database storage, and React Router multi-page navigation.',
      image: shopeeImg,
      icon: <FiShoppingCart />,
      cardBg: 'bg-gradient-to-br from-white/95 via-purple-50/65 to-indigo-50/45',
      border: 'border-purple-200/90 hover:border-purple-400',
      shadow: 'hover:shadow-purple-500/20',
      badge: 'bg-purple-100 text-purple-700 border-purple-200',
      accentText: 'group-hover:text-purple-600',
      tech: ['React.js', 'Context API', 'Firebase Auth', 'Realtime Database', 'React Router', 'Netlify'],
      github: 'https://github.com/Balwantkiraula/shopease-ecommerce',
      live: 'https://shopeaseeeeee.netlify.app/'
    },
    {
      id: 2,
      title: 'AI Chatbot Portal',
      category: 'AI Assistant Interface',
      description: 'A conversational, responsive chat interface with a polished frontend, connected with intelligent backend models and optimized for fast user interactivity.',
      image: chatbotImg,
      icon: <FiMessageSquare />,
      cardBg: 'bg-gradient-to-br from-white/95 via-pink-50/65 to-rose-50/45',
      border: 'border-pink-200/90 hover:border-pink-400',
      shadow: 'hover:shadow-pink-500/20',
      badge: 'bg-pink-100 text-pink-700 border-pink-200',
      accentText: 'group-hover:text-pink-600',
      tech: ['React.js', 'API Integration', 'Responsive Design', 'Tailwind CSS', 'Render'],
      github: '',
      live: 'https://chatbot-frontend1-jajq.onrender.com/'
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      category: 'Data & Metrics Visualizer',
      description: 'An interactive, clean operations dashboard for visualizing and monitoring data metrics, user growth, revenue charts, and active system events.',
      image: dashboardImg,
      icon: <FiBarChart2 />,
      cardBg: 'bg-gradient-to-br from-white/95 via-cyan-50/65 to-blue-50/45',
      border: 'border-cyan-200/90 hover:border-cyan-400',
      shadow: 'hover:shadow-cyan-500/20',
      badge: 'bg-cyan-100 text-cyan-700 border-cyan-200',
      accentText: 'group-hover:text-cyan-600',
      tech: ['React.js', 'Tailwind CSS', 'Vercel', 'Data Visuals', 'UI Shells'],
      github: '',
      live: 'https://dashboard-is48teogz-balwantkiraulas-projects.vercel.app/'
    },
    {
      id: 4,
      title: 'Task Flow Manager',
      category: 'Project & Kanban Board',
      description: 'A robust digital task management tool for planning, sorting, and organizing projects, custom lists, workflows, and task tracking.',
      image: taskmanagerImg,
      icon: <FiCheckSquare />,
      cardBg: 'bg-gradient-to-br from-white/95 via-emerald-50/65 to-teal-50/45',
      border: 'border-emerald-200/90 hover:border-emerald-400',
      shadow: 'hover:shadow-emerald-500/20',
      badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      accentText: 'group-hover:text-emerald-600',
      tech: ['React.js', 'State Persistence', 'Animations', 'Vercel', 'UX Flow'],
      github: '',
      live: 'https://task-managment-fkbtprpkp-balwantkiraulas-projects.vercel.app/'
    },
    {
      id: 5,
      title: 'FlowPilot — SaaS Landing',
      category: 'Next.js App & SaaS Landing',
      description: 'A gorgeous, conversion-focused mobile-first landing page for a SaaS platform. Features animated sections, clean pricing tables, and glowing highlights.',
      image: saaslandingImg,
      icon: <FaRocket />,
      cardBg: 'bg-gradient-to-br from-white/95 via-violet-50/65 to-purple-50/45',
      border: 'border-violet-200/90 hover:border-violet-400',
      shadow: 'hover:shadow-violet-500/20',
      badge: 'bg-violet-100 text-violet-700 border-violet-200',
      accentText: 'group-hover:text-violet-600',
      tech: ['Next.js', 'Tailwind CSS', 'App Router', 'Vercel', 'SaaS Branding'],
      github: '',
      live: 'https://landingpage-gamma-nine-76.vercel.app/'
    }
  ]

  const duplicatedProjects = [...projects, ...projects]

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
      id="projects" 
      className="py-16 md:py-20 bg-transparent relative overflow-hidden scroll-mt-20" 
      initial="hidden" 
      whileInView="show" 
      viewport={{ once: true, amount: 0.1 }} 
      variants={container}
    >
      {/* Ambient background glow */}
      <div className="absolute left-1/2 bottom-0 w-96 h-96 bg-[#e8dbff]/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 md:mb-12">
          <motion.h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight" variants={fadeUp}>
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </motion.h2>
          <motion.p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto font-medium" variants={fadeUp}>
            Showcase of recent live applications, demonstrating pixel-perfect frontend engineering, responsive dashboards, and clean state design.
          </motion.p>
          <motion.div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto rounded-full mt-5" variants={fadeUp}></motion.div>
        </div>
      </div>

      {/* Horizontal Auto-Scrolling Single Line Showcase */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left & Right Smooth Edge Fade Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 md:w-32 bg-gradient-to-r from-[#fff0ea] via-[#f4f0ff]/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 md:w-32 bg-gradient-to-l from-[#eefafd] via-[#f4f0ff]/80 to-transparent z-20 pointer-events-none" />

        {/* Auto Scrolling Marquee Track */}
        <div className="animate-marquee-scroll flex gap-6 items-stretch px-4">
          {duplicatedProjects.map((project, idx) => (
            <div 
              key={`${project.id}-${idx}`}
              className={`w-[275px] min-[380px]:w-[315px] sm:w-[340px] md:w-[360px] shrink-0 group ${project.cardBg} backdrop-blur-md rounded-3xl border ${project.border} shadow-md hover:shadow-2xl ${project.shadow} transition-all duration-300 relative flex flex-col justify-between overflow-hidden cursor-pointer hover:-translate-y-2`}
              onMouseEnter={() => setHoveredProject(`${project.id}-${idx}`)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image Preview Header */}
              <div className="relative h-44 sm:h-48 w-full overflow-hidden border-b border-black/5 bg-slate-900 shrink-0">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-108"
                />
                
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* Floating Category Pill on top of Image */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                  <span className={`inline-flex items-center px-2.5 py-1 ${project.badge} rounded-full text-[10px] font-extrabold shadow-sm backdrop-blur-md border`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className={`text-base sm:text-lg font-extrabold text-slate-900 mb-1.5 ${project.accentText} transition-colors tracking-tight line-clamp-1`}>
                    {project.title}
                  </h3>
                  <p className="text-slate-600 font-medium text-xs leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>
                </div>
                
                <div>
                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 4).map((tech, index) => (
                      <span 
                        key={index}
                        className="px-2.5 py-1 bg-white/85 text-slate-800 font-bold border border-slate-200/90 rounded-lg text-[11px] shadow-2xs transition-transform hover:scale-105"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className={`px-2 py-1 ${project.badge} font-extrabold rounded-lg text-[10px] border shadow-2xs`}>
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Action Links */}
                  {(project.github || project.live) && (
                    <div className="flex items-center gap-2 pt-3 border-t border-black/5">
                      {project.github && (
                        <a 
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center px-3 py-2 bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 font-bold rounded-xl text-xs shadow-2xs hover:shadow-xs transition-all active:scale-95"
                        >
                          <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                          Source
                        </a>
                      )}
                      {project.live && (
                        <a 
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center px-3 py-2 bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white font-extrabold rounded-xl text-xs shadow-md hover:shadow-cyan-500/20 transition-all active:scale-95"
                        >
                          <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Projects
