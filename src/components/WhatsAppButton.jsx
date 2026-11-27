import { FaWhatsapp } from 'react-icons/fa'

const WHATSAPP_NUMBER = '917618135309'
const PREDEFINED_MESSAGE =
  'Hello Balwant Kiraula! I visited your portfolio and would like to connect with you regarding a job opportunity / project.'

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREDEFINED_MESSAGE)}`

const WhatsAppButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Balwant Kiraula on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 group flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 via-green-500 to-teal-500 text-white shadow-lg shadow-emerald-500/35 hover:shadow-xl hover:shadow-emerald-500/45 transition-all duration-300 hover:scale-110 active:scale-95"
    >
      <span
        className="absolute inset-0 rounded-full bg-emerald-400/35 animate-ping pointer-events-none"
        aria-hidden="true"
      />
      <FaWhatsapp className="w-7 h-7 relative z-10" />
    </a>
  )
}

export default WhatsAppButton
