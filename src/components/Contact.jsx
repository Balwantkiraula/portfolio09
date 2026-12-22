import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiLinkedin, FiClock, FiCheckCircle, FiCheck, FiShield, FiZap, FiCopy } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const quickTopics = [
  'Frontend Role / Job',
  'Full-Stack Project',
  'Figma to React UI',
  'Freelance / Consulting'
]

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [selectedTopic, setSelectedTopic] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submittedName, setSubmittedName] = useState('')
  const [submissionMeta, setSubmissionMeta] = useState(null)
  const [copiedRef, setCopiedRef] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic)
    setFormData((prev) => ({
      ...prev,
      subject: `Inquiry regarding ${topic}`
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    setSubmitError('')
    setSubmittedName(formData.name.trim())

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      _subject: formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`,
      topic: selectedTopic || 'General Inquiry',
      message: formData.message.trim(),
      _template: 'table'
    }

    const startTime = performance.now()
    const minDelay = new Promise((resolve) => setTimeout(resolve, 600))

    try {
      const [response] = await Promise.all([
        fetch('https://formsubmit.co/ajax/balwantkiraula123@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        }),
        minDelay
      ])

      const data = await response.json().catch(() => ({}))
      if (!response.ok || data?.success === false || data?.success === 'false') {
        throw new Error(data?.message || 'Unable to send message right now.')
      }

      const latencyMs = Math.max(1, Math.round(performance.now() - startTime))
      const refNumber = `INQ-${Math.floor(1000 + Math.random() * 9000)}`

      setSubmissionMeta({
        referenceId: refNumber,
        statusCode: response.status || 200,
        latencyMs,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      })
      setSubmitStatus('success')
    } catch {
      setSubmitError('Could not deliver automatically right now. You can send directly via email or WhatsApp below.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetForm = () => {
    setSubmitStatus('')
    setSubmitError('')
    setSelectedTopic('')
    setSubmissionMeta(null)
    setCopiedRef(false)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const fallbackMailto = `mailto:balwantkiraula123@gmail.com?subject=${encodeURIComponent(
    formData.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
  )}`

  const handleCopyRef = () => {
    if (!submissionMeta?.referenceId) return
    navigator.clipboard?.writeText(submissionMeta.referenceId)
    setCopiedRef(true)
    setTimeout(() => setCopiedRef(false), 2000)
  }

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <FaGithub />,
      url: 'https://github.com/Balwantkiraula',
      color: 'hover:text-purple-600 hover:border-purple-300'
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedin />,
      url: 'https://www.linkedin.com/in/balwant-kiraula/',
      color: 'hover:text-cyan-600 hover:border-cyan-300'
    }
  ]

  const contactInfo = [
    {
      icon: <FiMail className="w-5 h-5 text-white" />,
      iconBg: 'bg-gradient-to-tr from-purple-600 via-purple-500 to-indigo-600 shadow-purple-500/30',
      title: 'Direct Email',
      value: 'balwantkiraula123@gmail.com',
      link: 'mailto:balwantkiraula123@gmail.com'
    },
    {
      icon: <FiPhone className="w-5 h-5 text-white" />,
      iconBg: 'bg-gradient-to-tr from-cyan-500 via-cyan-400 to-blue-600 shadow-cyan-500/30',
      title: 'Phone & WhatsApp',
      value: '+91 7618135309',
      link: 'tel:+917618135309'
    },
    {
      icon: <FiMapPin className="w-5 h-5 text-white" />,
      iconBg: 'bg-gradient-to-tr from-pink-500 via-rose-400 to-purple-600 shadow-pink-500/30',
      title: 'Location & Availability',
      value: 'Uttarakhand, India (Open to Remote / Relocation)',
      link: '#'
    }
  ]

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
      id="contact"
      className="py-16 md:py-20 bg-transparent relative overflow-hidden scroll-mt-20"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={container}
    >
      {/* Background Glow */}
      <div className="absolute right-0 bottom-1/4 w-80 h-80 bg-[#cff5fc]/25 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>
      <div className="absolute left-0 top-1/4 w-80 h-80 bg-[#e8dbff]/25 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-14">
          <motion.h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight" variants={fadeUp}>
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
              Let's Work Together
            </span>
          </motion.h2>
          <motion.p className="text-base text-slate-600 max-w-2xl mx-auto font-medium mb-4" variants={fadeUp}>
            I'm always open to discussing new opportunities, frontend positions, or your next digital project.
          </motion.p>
          <motion.div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto rounded-full" variants={fadeUp}></motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Column - Contact Details Card with Purple Theme Background */}
          <motion.div
            className="bg-gradient-to-br from-white/95 via-purple-50/60 to-indigo-50/45 backdrop-blur-md rounded-3xl border border-purple-200/90 hover:border-purple-400 shadow-md hover:shadow-xl hover:shadow-purple-500/15 transition-all duration-300 p-6 md:p-8 flex flex-col justify-between relative group hover:-translate-y-1.5 overflow-hidden"
            variants={fadeUp}
          >
            <div>
              {/* Active Availability Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50/90 border border-emerald-200 text-emerald-700 rounded-full text-xs font-bold mb-4 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Available for Full-time Roles &amp; Projects
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                Get In Touch
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed mb-6">
                Looking for a dedicated, growth-minded Frontend Developer? Feel free to reach out directly or submit the inquiry form. I'm excited to connect!
              </p>

              {/* Contact Info List */}
              <div className="space-y-3.5 mb-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="group/item flex items-center space-x-3.5 p-3.5 bg-white/80 hover:bg-white rounded-2xl border border-purple-100 hover:border-purple-300 shadow-2xs hover:shadow-md transition-all duration-200"
                  >
                    <div className={`w-11 h-11 rounded-xl ${info.iconBg} shadow-md flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform duration-300`}>
                      {info.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[10px] sm:text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                        {info.title}
                      </h4>
                      <p className="text-slate-900 font-extrabold text-xs sm:text-sm group-hover/item:text-purple-600 transition-colors truncate">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Response Time Guarantee Box */}
              <div className="p-3.5 bg-white/60 border border-purple-100/90 rounded-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                  <FiClock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Quick Response Guarantee</p>
                  <p className="text-[11px] text-slate-500 font-medium">All incoming inquiries answered in less than 24 hours.</p>
                </div>
              </div>
            </div>

            {/* Social Links Footer */}
            <div className="pt-6 border-t border-black/5 mt-6 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-0.5">Social Profiles</h4>
                <p className="text-xs text-slate-500 font-medium">Connect &amp; collaborate online</p>
              </div>
              <div className="flex space-x-2.5">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-white/90 hover:bg-white rounded-xl flex items-center justify-center text-xl border border-purple-200 text-slate-700 ${social.color} shadow-2xs hover:shadow-md transition-all duration-200 hover:scale-105`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form with Cyan/Blue Theme Background */}
          <motion.div
            className="bg-gradient-to-br from-white/95 via-cyan-50/60 to-blue-50/45 backdrop-blur-md rounded-3xl border border-cyan-200/90 hover:border-cyan-400 shadow-md hover:shadow-xl hover:shadow-cyan-500/15 transition-all duration-300 p-4 sm:p-6 md:p-8 flex flex-col justify-between min-h-[500px] relative group hover:-translate-y-1.5 overflow-hidden"
            variants={fadeUp}
          >
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                /* Enhanced Production-Ready Thank You State */
                <motion.div
                  key="thank-you"
                  className="py-4 sm:py-6 px-2 text-center flex flex-col items-center justify-between h-full space-y-5 my-auto"
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  {/* Top Celebratory Badge */}
                  <div className="flex flex-col items-center">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 aspect-square shrink-0 bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30 rounded-2xl flex items-center justify-center">
                        <FiCheck className="w-8 h-8 stroke-[3]" />
                      </div>
                      <div className="absolute -inset-1 rounded-2xl bg-emerald-400/25 animate-pulse pointer-events-none" />
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full text-xs font-bold mb-2.5">
                      <FiCheckCircle className="w-3.5 h-3.5 shrink-0" />
                      Message Sent Successfully
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                      Thank You{submittedName ? `, ${submittedName}` : ''}!
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm font-medium max-w-md mx-auto leading-relaxed">
                      Your note has reached my inbox. I appreciate you taking the time to connect and will review your message immediately.
                    </p>
                  </div>

                  {/* API Delivery Receipt Pill */}
                  {submissionMeta && (
                    <div className="w-full max-w-md flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-white/85 backdrop-blur-md rounded-xl border border-emerald-200/80 shadow-2xs text-[11px] font-semibold text-slate-600">
                      <button
                        type="button"
                        onClick={handleCopyRef}
                        className="inline-flex items-center gap-1.5 font-mono font-bold text-slate-800 hover:text-cyan-600 transition-colors cursor-pointer"
                        title="Copy Reference ID"
                      >
                        <span>{submissionMeta.referenceId}</span>
                        <FiCopy className="w-3 h-3 text-slate-400" />
                        {copiedRef && <span className="text-emerald-600 font-sans text-[10px]">Copied!</span>}
                      </button>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          {submissionMeta.statusCode} Delivered
                        </span>
                        <span className="text-slate-400">•</span>
                        <span>{submissionMeta.timestamp}</span>
                      </div>
                    </div>
                  )}

                  {/* 3-Step Delivery Progress Tracker */}
                  <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-cyan-200/80 shadow-2xs space-y-3 text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-xs shrink-0">
                        1
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900">Delivered to Inbox</p>
                        <p className="text-[11px] text-slate-500 truncate">Message safely transmitted via secure service</p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-bold shrink-0">
                        Done <FiCheck className="w-3 h-3" />
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-cyan-100 text-cyan-700 font-bold flex items-center justify-center text-xs shrink-0">
                        2
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900">Reviewing Details</p>
                        <p className="text-[11px] text-slate-500 truncate">Checking project requirements and tech stack</p>
                      </div>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-700 text-[11px] font-bold shrink-0">
                        In Queue
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 font-bold flex items-center justify-center text-xs shrink-0">
                        3
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900">Personal Response</p>
                        <p className="text-[11px] text-slate-500 truncate">I'll get back to you within &lt; 24 hours</p>
                      </div>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 text-[11px] font-bold shrink-0">
                        Pending
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-center gap-3 w-full pt-1">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-5 py-2.5 text-xs font-extrabold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-xl transition-all cursor-pointer active:scale-95 shadow-2xs hover:shadow-xs"
                    >
                      Send Another Note
                    </button>
                    <a
                      href="https://www.linkedin.com/in/balwant-kiraula/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 text-xs font-extrabold text-white bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center gap-1.5"
                    >
                      <FiLinkedin className="w-3.5 h-3.5" />
                      Connect on LinkedIn
                    </a>
                  </div>
                </motion.div>
              ) : (
                /* Richly Filled Contact Form */
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 relative"
                >
                  {isSubmitting && (
                    <div className="absolute -top-4 sm:-top-6 md:-top-8 -left-4 sm:-left-6 md:-left-8 -right-4 sm:-right-6 md:-right-8 h-1 bg-cyan-100 overflow-hidden rounded-t-3xl">
                      <motion.div
                        className="h-full w-1/2 bg-gradient-to-r from-purple-600 via-cyan-500 to-emerald-400"
                        initial={{ x: '-100%' }}
                        animate={{ x: '200%' }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-1">
                      Send Me a Message
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                      Have an open frontend opportunity, a project idea, or a question? Fill in the details below and let's talk.
                    </p>
                  </div>

                  {/* Quick Topic Chips */}
                  <div>
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                      What are you interested in? (Quick Select)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {quickTopics.map((topic, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleTopicClick(topic)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${selectedTopic === topic
                            ? 'bg-cyan-600 text-white border-cyan-600 shadow-xs scale-105'
                            : 'bg-white/80 text-slate-700 border-cyan-200/80 hover:border-cyan-400 hover:bg-white'
                            }`}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
                    <fieldset disabled={isSubmitting} className="space-y-3.5 disabled:opacity-70 transition-opacity">
                      <div className="grid md:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="name" className="block text-xs font-extrabold text-slate-700 mb-1.5">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-3.5 py-2.5 bg-white/80 border border-cyan-200/90 rounded-xl text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white transition-all shadow-2xs"
                            placeholder="e.g. Alex Johnson"
                          />
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-xs font-extrabold text-slate-700 mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-3.5 py-2.5 bg-white/80 border border-cyan-200/90 rounded-xl text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white transition-all shadow-2xs"
                            placeholder="alex@company.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-xs font-extrabold text-slate-700 mb-1.5">
                          Subject / Opportunity *
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-3.5 py-2.5 bg-white/80 border border-cyan-200/90 rounded-xl text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white transition-all shadow-2xs"
                          placeholder="e.g. Frontend Developer Role / Project Proposal"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-xs font-extrabold text-slate-700 mb-1.5">
                          Your Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={3}
                          className="w-full px-3.5 py-2.5 bg-white/80 border border-cyan-200/90 rounded-xl text-slate-800 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white transition-all resize-none shadow-2xs"
                          placeholder="Tell me about the role, project goals, timeline, or any questions..."
                        />
                      </div>
                    </fieldset>

                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span>{submitError}</span>
                        <a
                          href={fallbackMailto}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold shrink-0 hover:bg-rose-700 transition-colors"
                        >
                          <FiMail className="w-3.5 h-3.5" /> Open Email App
                        </a>
                      </div>
                    )}

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-5 py-3.5 bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white font-extrabold rounded-xl text-sm transition-all shadow-md hover:shadow-lg hover:shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-98 flex items-center justify-center gap-2 mt-2"
                      whileTap={{ scale: 0.98 }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="loading mr-1.5"></div>
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <FiSend className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </motion.button>

                    {/* Bottom Security & Privacy Tagline */}
                    <div className="flex items-center justify-center gap-3 text-[11px] font-semibold text-slate-500 pt-1">
                      <span className="flex items-center gap-1">
                        <FiShield className="text-cyan-600 w-3 h-3" />
                        100% Privacy Protected
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <FiZap className="text-amber-500 w-3 h-3" />
                        Fast 24h Turnaround
                      </span>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}

export default Contact
