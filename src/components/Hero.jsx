import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import profileImage from '../assets/1757647829086.jpg'
import { FaReact, FaJsSquare, FaBolt, FaCodeBranch, FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiNextdotjs, SiTailwindcss, SiTypescript } from 'react-icons/si'
import { FiCopy, FiCheck, FiMail, FiArrowRight, FiTerminal, FiCode, FiLayers, FiCheckCircle } from 'react-icons/fi'
import { WHATSAPP_URL } from './WhatsAppButton'

const TEXTS = [
  'JavaScript Developer',
  'React.js Developer',
  'Next.js Developer',
  'MERN Stack Developer',
  'Full Stack Developer'
]

const Hero = () => {
  const [currentText, setCurrentText] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [displayText, setDisplayText] = useState('')
  const [activeTab, setActiveTab] = useState('editor') // 'editor' | 'terminal'
  const [copied, setCopied] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [terminalOutput, setTerminalOutput] = useState([
    { type: 'input', text: 'npx balwant-info --status' },
    { type: 'output', text: '✔ Initializing Developer Environment...' },
    { type: 'output', text: '🟢 Status: Available for Frontend & Full-Stack Roles' },
    { type: 'output', text: '💡 Click any quick command below to run shell script:' }
  ])

  useEffect(() => {
    const typeSpeed = isDeleting ? 40 : 80
    const pauseTime = 1800

    const timeout = setTimeout(() => {
      const current = TEXTS[currentText]

      if (!isDeleting && displayText === current) {
        setTimeout(() => setIsDeleting(true), pauseTime)
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false)
        setCurrentText((prev) => (prev + 1) % TEXTS.length)
      } else {
        setDisplayText(isDeleting
          ? current.substring(0, displayText.length - 1)
          : current.substring(0, displayText.length + 1)
        )
      }
    }, typeSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentText])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('balwantkiraula123@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const runTerminalCommand = (cmdText) => {
    if (isTyping) return
    setIsTyping(true)

    setTerminalOutput(prev => [...prev, { type: 'input', text: '' }])

    let currentCommand = ''
    let index = 0
    const interval = setInterval(() => {
      if (index < cmdText.length) {
        currentCommand += cmdText[index]
        setTerminalOutput(prev => {
          const next = [...prev]
          next[next.length - 1] = { type: 'input', text: currentCommand }
          return next
        })
        index++
      } else {
        clearInterval(interval)

        setTimeout(() => {
          let outputText = []
          if (cmdText === 'npm run dev') {
            outputText = [
              '  ⚡ vite v7.1.5 ready in 180ms',
              '  ➜  Local:   http://localhost:3000/',
              '  ✔ Status: Balwant Kiraula Workspace Online',
              '  🚀 Stack: Next.js 15, React 19, Tailwind CSS'
            ]
          } else if (cmdText === 'cat skills.json') {
            outputText = [
              '  {',
              '    "core": ["Next.js", "React.js", "JavaScript (ES6+)"],',
              '    "stateAndApi": ["Redux Toolkit", "Axios", "JWT / RBAC"],',
              '    "styling": ["Tailwind CSS", "CSS3", "Framer Motion"],',
              '    "domains": ["EdTech LMS", "Telemedicine", "SaaS", "D2C"]',
              '  }'
            ]
          } else if (cmdText === 'git status') {
            outputText = [
              '  On branch main',
              '  Your branch is up to date with \'origin/main\'.',
              '  ✔ 8+ Live Production Platforms & 15+ Apps Shipped.',
              '  ✔ Clean modular architecture. Ready to contribute! 🚀'
            ]
          } else {
            outputText = ['  Command executed successfully.']
          }

          setTerminalOutput(prev => [
            ...prev,
            ...outputText.map(line => ({ type: 'output', text: line }))
          ])
          setIsTyping(false)
        }, 150)
      }
    }, 28)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, when: 'beforeChildren' }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
  }

  const floatVariants = (duration, delay = 0) => ({
    animate: {
      y: [0, -10, 0],
      x: [0, 4, 0],
      transition: {
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  })

  return (
    <motion.section
      id="home"
      aria-labelledby="hero-heading"
      className="min-h-[88vh] flex items-center justify-center relative overflow-hidden scroll-mt-20 pt-8 pb-12 md:pt-10 md:pb-16 lg:pt-12 lg:pb-18"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Subtle Background Mesh Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" aria-hidden="true"></div>

      {/* Dynamic Ambient Blur Glows */}
      <motion.div
        className="absolute top-10 left-5 w-72 h-72 bg-[#ffe4d9]/35 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
        animate={{ x: [0, 25, -25, 0], y: [0, -25, 25, 0] }}
        transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-28 right-10 w-96 h-96 bg-[#e8dbff]/30 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
        animate={{ x: [0, -30, 30, 0], y: [0, 30, -30, 0] }}
        transition={{ repeat: Infinity, duration: 26, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 left-1/3 w-80 h-80 bg-[#cff5fc]/40 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
        animate={{ x: [0, 30, -30, 0], y: [0, 30, -30, 0] }}
        transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
        {/* Main Content Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Aligned Hero Content & CTAs */}
          <motion.div
            className="col-span-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left w-full"
            variants={containerVariants}
          >
            {/* Top Status Capsule Pill */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-5 w-full"
            >
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/90 backdrop-blur-md border border-purple-200 text-purple-700 rounded-full text-xs font-bold shadow-2xs cursor-default hover:scale-105 transition-transform"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Available for New Roles
              </div>
              <div className="inline-flex items-center px-3.5 py-1.5 bg-white/70 backdrop-blur-md border border-slate-200/80 rounded-full text-xs font-bold text-slate-600 shadow-2xs cursor-default">
                📍 Uttarakhand, India (Open to Remote)
              </div>
            </motion.div>

            {/* Profile Image for Mobile / Tablet */}
            <motion.div
              className="relative w-28 h-28 mb-5 lg:hidden group mx-auto"
              variants={itemVariants}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-cyan-400 rounded-full blur-md opacity-40 pointer-events-none"></div>
              <div className="w-full h-full rounded-full overflow-hidden shadow-xl border-4 border-white/90 relative z-10">
                <img src={profileImage} alt="Balwant Kiraula" className="w-full h-full object-cover" />
              </div>
            </motion.div>

            {/* Main Name Heading */}
            <motion.div variants={itemVariants} className="w-full">
              <span className="block text-xs sm:text-base font-bold uppercase tracking-widest text-slate-500 mb-1">
                Frontend Developer
              </span>
              <h1
                id="hero-heading"
                className="text-3.5xl min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-3 sm:mb-4"
              >
                <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
                  Balwant Kiraula
                </span>
              </h1>
            </motion.div>

            {/* Dynamic Animated Role Text */}
            <motion.div className="h-9 sm:h-12 flex items-center justify-center lg:justify-start mb-3 sm:mb-4 w-full" variants={itemVariants}>
              <p className="text-lg min-[400px]:text-xl sm:text-2xl md:text-3xl font-bold text-slate-700">
                I build with{' '}
                <span className="bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent font-extrabold">
                  {displayText}
                  <span className="text-purple-600 animate-pulse">|</span>
                </span>
              </p>
            </motion.div>

            {/* Description Summary */}
            <motion.p
              className="text-base sm:text-lg text-slate-600 mb-6 max-w-xl leading-relaxed font-medium w-full"
              variants={itemVariants}
            >
              Frontend Developer engineering fast, production-grade Next.js &amp; React.js applications across{' '}
              <span className="font-bold text-slate-800">EdTech LMS, Telemedicine, SaaS, and D2C</span>{' '}
              — with clean API layers, auth flows, and responsive UI architecture.
            </motion.p>

            {/* Quick Proof Pills */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-8"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-purple-200/90 text-purple-700 text-xs font-bold rounded-lg shadow-2xs">
                <FiCheckCircle className="text-purple-600 w-3.5 h-3.5" /> 8+ Live Production Sites
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-cyan-200/90 text-cyan-700 text-xs font-bold rounded-lg shadow-2xs">
                <FiCheckCircle className="text-cyan-600 w-3.5 h-3.5" /> Frontend @ Blazync
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-emerald-200/90 text-emerald-700 text-xs font-bold rounded-lg shadow-2xs">
                <FiCheckCircle className="text-emerald-600 w-3.5 h-3.5" /> MCA Graduate
              </span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col gap-3.5 justify-center lg:justify-start items-center w-full lg:flex-row lg:flex-wrap"
              variants={itemVariants}
            >
              {/* Explore Projects — full width on mobile */}
              <motion.button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group relative w-full lg:w-auto px-7 py-3.5 bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 rounded-full font-bold text-white shadow-md hover:shadow-lg hover:shadow-cyan-500/20 flex justify-center items-center gap-2 cursor-pointer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Projects
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              {/* Get In Touch + Copy Email — side by side on mobile */}
              <div className="flex flex-row gap-3 w-full lg:w-auto lg:contents">
                <motion.a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 lg:flex-none lg:w-auto px-5 py-3.5 bg-white/90 hover:bg-white text-slate-800 font-bold rounded-full border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-purple-300 flex justify-center items-center gap-2 transition-all cursor-pointer"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <FiMail className="text-purple-600 w-4 h-4" />
                  Get In Touch
                </motion.a>

                <motion.button
                  type="button"
                  onClick={copyEmailToClipboard}
                  title="Copy email address"
                  className={`flex-1 lg:flex-none lg:w-auto px-5 py-3.5 rounded-full font-bold shadow-2xs border flex items-center justify-center gap-2 transition-all cursor-pointer ${copied
                      ? 'bg-emerald-500 border-emerald-600 text-white shadow-md'
                      : 'bg-white/80 hover:bg-white border-slate-200 text-slate-700'
                    }`}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {copied ? (
                    <>
                      <FiCheck className="text-base animate-bounce" /> Copied!
                    </>
                  ) : (
                    <>
                      <FiCopy className="text-slate-500" /> Copy Email
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Social Profile Links Under CTAs */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 pt-6">
              <span className="text-xs font-bold text-slate-500">Profiles:</span>
              <a
                href="https://github.com/Balwantkiraula"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/80 hover:bg-white border border-slate-200 text-slate-700 hover:text-purple-600 rounded-lg text-xs font-bold shadow-2xs transition-all hover:scale-105"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/balwant-kiraula/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/80 hover:bg-white border border-slate-200 text-slate-700 hover:text-cyan-600 rounded-lg text-xs font-bold shadow-2xs transition-all hover:scale-105"
              >
                <FaLinkedin className="text-cyan-600" /> LinkedIn
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: VS Code / IDE Interactive Window */}
          <motion.div
            className="col-span-1 lg:col-span-5 flex justify-center items-center relative pt-4 lg:pt-0 w-full"
            variants={itemVariants}
          >
            {/* Floating Orbiting Tech Bubbles around IDE */}
            <motion.div
              className="hidden lg:flex absolute -top-5 -right-3 w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md items-center justify-center border border-slate-200 shadow-lg text-cyan-500 z-30 text-2xl"
              variants={floatVariants(4)}
              animate="animate"
              whileHover={{ scale: 1.2 }}
            >
              <FaReact style={{ animation: 'spin 12s linear infinite' }} />
            </motion.div>

            <motion.div
              className="hidden lg:flex absolute top-1/3 -left-6 w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md items-center justify-center border border-slate-200 shadow-lg text-slate-950 z-30 text-2xl"
              variants={floatVariants(4.5, 0.5)}
              animate="animate"
              whileHover={{ scale: 1.2 }}
            >
              <SiNextdotjs className="text-slate-950 w-6 h-6" />
            </motion.div>

            <motion.div
              className="hidden lg:flex absolute bottom-1/4 -right-6 w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md items-center justify-center border border-slate-200 shadow-lg text-yellow-500 z-30 text-2xl"
              variants={floatVariants(5, 1)}
              animate="animate"
              whileHover={{ scale: 1.2 }}
            >
              <FaJsSquare />
            </motion.div>

            <motion.div
              className="hidden lg:flex absolute -bottom-5 left-1/4 w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md items-center justify-center border border-slate-200 shadow-lg text-sky-400 z-30 text-2xl"
              variants={floatVariants(3.8, 1.5)}
              animate="animate"
              whileHover={{ scale: 1.2 }}
            >
              <SiTailwindcss />
            </motion.div>

            {/* IDE Mockup Card Container */}
            <div className="relative w-full max-w-[480px]">
              <motion.div
                className="relative w-full bg-slate-900 rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden z-10 text-slate-200"
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
              >
                {/* Window Header Bar with macOS Buttons & Interactive Tabs */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800 select-none">
                  {/* macOS Dots */}
                  <div className="flex gap-2 items-center">
                    <span className="w-3 h-3 rounded-full bg-rose-500/90 block shadow-xs"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500/90 block shadow-xs"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/90 block shadow-xs"></span>
                  </div>

                  {/* Tab Switchers */}
                  <div className="flex gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
                    <button
                      onClick={() => setActiveTab('editor')}
                      className={`px-3 py-1 text-[11px] font-mono font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${activeTab === 'editor'
                          ? 'bg-slate-800 text-cyan-300 shadow-xs'
                          : 'text-slate-400 hover:text-slate-200'
                        }`}
                    >
                      <FiCode className="text-cyan-400" /> developer.tsx
                    </button>
                    <button
                      onClick={() => setActiveTab('terminal')}
                      className={`px-3 py-1 text-[11px] font-mono font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${activeTab === 'terminal'
                          ? 'bg-slate-800 text-emerald-300 shadow-xs'
                          : 'text-slate-400 hover:text-slate-200'
                        }`}
                    >
                      <FiTerminal className="text-emerald-400" /> terminal.sh
                    </button>
                  </div>

                  {/* Active Indicator */}
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest hidden sm:inline">
                    VS Code
                  </span>
                </div>

                {/* Tab Content 1: Rich Syntax-Highlighted Code */}
                {activeTab === 'editor' ? (
                  <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed text-left overflow-x-auto bg-slate-900 min-h-[290px]">
                    <table className="w-full border-collapse">
                      <tbody>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">1</td>
                          <td><span className="text-purple-400 font-bold">interface</span> <span className="text-yellow-300 font-bold">Developer</span> {'{'}</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">2</td>
                          <td className="pl-4"><span className="text-slate-400">name:</span> <span className="text-cyan-300">string</span>;</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">3</td>
                          <td className="pl-4"><span className="text-slate-400">role:</span> <span className="text-cyan-300">string</span>;</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">4</td>
                          <td className="pl-4"><span className="text-slate-400">coreStack:</span> <span className="text-cyan-300">string[]</span>;</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">5</td>
                          <td className="pl-4"><span className="text-slate-400">available:</span> <span className="text-cyan-300">boolean</span>;</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">6</td>
                          <td>{'}'}</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">7</td>
                          <td><span className="text-purple-400 font-bold">const</span> <span className="text-blue-400 font-bold">balwant</span>: <span className="text-yellow-300">Developer</span> = {'{'}</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">8</td>
                          <td className="pl-4"><span className="text-slate-300">name:</span> <span className="text-emerald-400">'Balwant Kiraula'</span>,</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">9</td>
                          <td className="pl-4"><span className="text-slate-300">role:</span> <span className="text-emerald-400">'Frontend Developer'</span>,</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">10</td>
                          <td className="pl-4"><span className="text-slate-300">coreStack:</span> <span className="text-slate-400">[</span><span className="text-emerald-400">'Next.js'</span>, <span className="text-emerald-400">'React'</span>, <span className="text-emerald-400">'Tailwind'</span><span className="text-slate-400">]</span>,</td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">11</td>
                          <td className="pl-4"><span className="text-slate-300">available:</span> <span className="text-pink-400 font-bold">true</span></td>
                        </tr>
                        <tr>
                          <td className="pr-3 text-slate-600 text-right select-none w-5 font-bold">12</td>
                          <td>{'};'}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : (
                  /* Tab Content 2: Interactive Shell Terminal */
                  <div className="p-4 font-mono text-[10px] sm:text-xs text-left min-h-[290px] flex flex-col justify-between bg-slate-950">
                    <div className="space-y-1.5 overflow-y-auto max-h-[190px] pr-1">
                      {terminalOutput.map((line, idx) => (
                        <div
                          key={idx}
                          className={line.type === 'input' ? 'text-cyan-400 font-bold' : 'text-emerald-400'}
                        >
                          {line.type === 'input' ? `$ ${line.text}` : line.text}
                        </div>
                      ))}
                    </div>

                    {/* Quick Command Launcher */}
                    <div className="border-t border-slate-800 pt-3 mt-2 select-none">
                      <div className="text-[10px] text-slate-400 mb-2 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <FiTerminal className="text-cyan-400" /> Run Quick Script:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => runTerminalCommand('npm run dev')}
                          disabled={isTyping}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-[10px] text-cyan-300 font-bold cursor-pointer disabled:opacity-50 transition-colors"
                        >
                          npm run dev
                        </button>
                        <button
                          onClick={() => runTerminalCommand('cat skills.json')}
                          disabled={isTyping}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-[10px] text-yellow-300 font-bold cursor-pointer disabled:opacity-50 transition-colors"
                        >
                          cat skills.json
                        </button>
                        <button
                          onClick={() => runTerminalCommand('git status')}
                          disabled={isTyping}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-[10px] text-pink-300 font-bold cursor-pointer disabled:opacity-50 transition-colors"
                        >
                          git status
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Status Bar */}
                <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Ready</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>TypeScript React</span>
                    <span>UTF-8</span>
                  </div>
                </div>
              </motion.div>

              {/* Sleek Floating Author Badge (cleanly placed without obscuring code) */}
              <motion.div
                className="hidden sm:flex absolute -bottom-6 -right-4 z-20 items-center gap-3 bg-white/95 backdrop-blur-md rounded-2xl p-2.5 pr-4 border border-slate-200 shadow-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-purple-200 shadow-sm shrink-0">
                  <img src={profileImage} alt="Balwant Kiraula" className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold text-slate-900 leading-tight">Balwant Kiraula</p>
                  <p className="text-[10px] font-bold text-purple-600">Frontend Specialist</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Developer Key-Stats Ribbon at the Bottom */}
        <motion.div
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 md:mt-18 lg:mt-20"
          variants={itemVariants}
        >
          {/* Card 1: Expertise */}
          <motion.div
            className="group relative bg-gradient-to-br from-white/95 via-purple-50/50 to-indigo-50/40 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-purple-200/80 hover:border-purple-400 shadow-md hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300 flex items-center gap-4 overflow-hidden cursor-pointer"
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          >
            {/* Vibrant Icon Capsule */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 via-purple-500 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-purple-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 flex-shrink-0">
              <FaReact style={{ animation: 'spin 12s linear infinite' }} />
            </div>

            <div className="text-left flex-1 min-w-0">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-100/90 text-purple-700 border border-purple-200 mb-1">
                Expertise
              </span>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-purple-600 transition-colors truncate">
                React &amp; Next.js Core
              </p>
              <p className="text-xs font-semibold text-slate-500">
                Modern Component Systems
              </p>
            </div>
          </motion.div>

          {/* Card 2: Focus */}
          <motion.div
            className="group relative bg-gradient-to-br from-white/95 via-cyan-50/50 to-blue-50/40 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-cyan-200/80 hover:border-cyan-400 shadow-md hover:shadow-xl hover:shadow-cyan-500/15 transition-all duration-300 flex items-center gap-4 overflow-hidden cursor-pointer"
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          >
            {/* Vibrant Icon Capsule */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-cyan-400 to-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-cyan-500/30 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300 flex-shrink-0">
              <FaBolt />
            </div>

            <div className="text-left flex-1 min-w-0">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-cyan-100/90 text-cyan-700 border border-cyan-200 mb-1">
                Focus
              </span>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-cyan-600 transition-colors truncate">
                Speed &amp; Clean Code
              </p>
              <p className="text-xs font-semibold text-slate-500">
                Pixel-Perfect Architecture
              </p>
            </div>
          </motion.div>

          {/* Card 3: Workflows */}
          <motion.div
            className="group relative bg-gradient-to-br from-white/95 via-emerald-50/50 to-teal-50/40 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-emerald-200/80 hover:border-emerald-400 shadow-md hover:shadow-xl hover:shadow-emerald-500/15 transition-all duration-300 flex items-center gap-4 overflow-hidden cursor-pointer"
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          >
            {/* Vibrant Icon Capsule */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 via-emerald-400 to-teal-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-emerald-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 flex-shrink-0">
              <FaCodeBranch />
            </div>

            <div className="text-left flex-1 min-w-0">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100/90 text-emerald-700 border border-emerald-200 mb-1">
                Workflows
              </span>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors truncate">
                Agile Git &amp; REST APIs
              </p>
              <p className="text-xs font-semibold text-slate-500">
                Full-Stack Integration
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Hero
