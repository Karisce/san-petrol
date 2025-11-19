'use client'

/**
 * DOTTY WIDGET - Chatbot Embebible by Superdot
 *
 * Componente standalone para instalar en cualquier sitio web de clientes.
 * Solo copia este archivo a tu proyecto y úsalo.
 *
 * INSTALACIÓN:
 * 1. Copia este archivo a tu proyecto
 * 2. Importa: import DottyWidget from '@/components/DottyWidget'
 * 3. Usa: <DottyWidget config={{ ... }} />
 *
 * CONFIGURACIÓN MÍNIMA:
 * <DottyWidget
 *   config={{
 *     primaryColor: '#ff6b6b',              // Color principal del cliente
 *     secondaryColor: '#ee5a6f',            // Color secundario del cliente
 *     companyName: 'Nombre del Cliente',   // Nombre de la empresa cliente
 *     whatsappNumber: '5219991234567',     // WhatsApp del cliente
 *     email: 'contacto@cliente.com',       // Email del cliente
 *   }}
 * />
 *
 * NOTA: El bot SIEMPRE se llama "Dotty" y está powered by Superdot.
 * No cambies el nombre del bot (botName) - es parte de la marca Superdot.
 */

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bot, CheckCircle2, Mail, Phone, Search, Send, Video, X } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

// ============================================================================
// TIPOS
// ============================================================================

interface DottyConfig {
  primaryColor?: string
  secondaryColor?: string
  botName?: string
  welcomeMessage?: string
  companyName?: string
  siteContent?: string
  quickQuestions?: Array<{ question: string; category: string }>
  customResponses?: Record<string, { text: string; options?: Array<{ label: string; value: string }> }>
  whatsappNumber?: string
  email?: string
  phone?: string
  calendlyUrl?: string
}

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  type?: 'text' | 'options'
  options?: Array<{ label: string; value: string; icon?: React.ComponentType<{ className?: string }> }>
}

// ============================================================================
// CONFIGURACIÓN POR DEFECTO
// ============================================================================

const DEFAULT_CONFIG: Required<DottyConfig> = {
  primaryColor: '#3b82f6',
  secondaryColor: '#6366f1',
  botName: 'Dotty',
  companyName: 'Superdot',
  siteContent: '',
  welcomeMessage: '👋 ¡Hola! Soy Dotty.\n\nEstoy aquí para ayudarte a navegar este sitio y responder cualquier duda que tengas.\n\nPuedo ayudarte a encontrar información, contactar al equipo o lo que necesites.\n\nPowered by Superdot',
  quickQuestions: [
    { question: '¿Qué hacen aquí?', category: 'services' },
    { question: '¿Cómo los contacto?', category: 'contact' },
    { question: 'Quiero hablar con alguien', category: 'talk' },
    { question: 'Ver más información', category: 'info' },
  ],
  customResponses: {
    services: {
      text: 'Perfecto, déjame contarte. 💡\n\nAquí encontrarás servicios diseñados para ayudarte a alcanzar tus objetivos. Cada solución está pensada para darte resultados reales.\n\n¿Qué te gustaría saber específicamente?',
      options: [
        { label: 'Hablar con un experto', value: 'whatsapp' },
        { label: 'Ver casos de éxito', value: 'info' },
        { label: 'Agendar demo', value: 'video' },
      ],
    },
    contact: {
      text: '📞 Hay varias formas de conectar:\n\n• WhatsApp → Respuesta inmediata\n• Email → Para consultas detalladas\n• Videollamada → Para hablar cara a cara\n\n¿Cuál prefieres?',
      options: [
        { label: 'WhatsApp (más rápido)', value: 'whatsapp' },
        { label: 'Agendar llamada', value: 'video' },
        { label: 'Enviar email', value: 'email' },
      ],
    },
    talk: {
      text: '¡Excelente! 🎯\n\nNada mejor que hablar directamente. Te puedo conectar ahora mismo por WhatsApp o podemos agendar una videollamada según tu disponibilidad.\n\n¿Qué prefieres?',
      options: [
        { label: 'WhatsApp ahora', value: 'whatsapp' },
        { label: 'Agendar videollamada', value: 'video' },
        { label: 'Enviar email', value: 'email' },
      ],
    },
    info: {
      text: 'Claro, con gusto. 📋\n\nPuedo darte información sobre servicios, precios, casos de éxito o lo que necesites. También puedes explorar el sitio o hablar directamente con el equipo.\n\n¿Qué te interesa más?',
      options: [
        { label: 'Hablar con el equipo', value: 'whatsapp' },
        { label: 'Ver servicios', value: 'services' },
        { label: 'Agendar demo', value: 'video' },
      ],
    },
  },
  whatsappNumber: '5219991234567',
  email: 'contacto@ejemplo.com',
  phone: '+529991234567',
  calendlyUrl: 'https://calendly.com/tu-usuario',
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function DottyWidget({ config = {} }: { config?: DottyConfig }) {
  // Merge config con defaults
  const cfg: Required<DottyConfig> = {
    ...DEFAULT_CONFIG,
    ...config,
    quickQuestions: config.quickQuestions || DEFAULT_CONFIG.quickQuestions,
    customResponses: { ...DEFAULT_CONFIG.customResponses, ...config.customResponses },
  }

  // Estados
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: cfg.welcomeMessage,
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll
  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  // Auto-focus input
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Lee el contenido de la página si no se proporcionó
  useEffect(() => {
    if (!cfg.siteContent && typeof document !== 'undefined') {
      const content = document.body.innerText.slice(0, 5000) // Primeros 5000 caracteres
      cfg.siteContent = content
    }
  }, [])

  // ============================================================================
  // HANDLERS
  // ============================================================================

  const handleQuickQuestion = (question: typeof cfg.quickQuestions[0]) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: question.question,
      sender: 'user',
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const response = cfg.customResponses[question.category] || getDefaultResponse()
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
        type: response.options ? 'options' : 'text',
        options: response.options?.map(opt => ({
          ...opt,
          icon: getIconForOption(opt.value)
        })),
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleOptionClick = (option: { label: string; value: string }) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: option.label,
      sender: 'user',
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setIsTyping(true)

    setTimeout(() => {
      // Manejar acciones de contacto
      if (['whatsapp', 'phone', 'video', 'email'].includes(option.value)) {
        handleContactRedirect(option.value)
        const contactMessages: Record<string, string> = {
          whatsapp: '✅ Perfecto, abriendo WhatsApp...\n\n¡Te conectaré en un segundo!',
          phone: '📞 Iniciando llamada...\n\nEn un momento estarás conectado.',
          video: '🎥 Genial, te llevo al calendario...\n\nElige el horario que mejor te funcione.',
          email: '📧 Abriendo tu email...\n\n¡Escribe lo que necesites!'
        }
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: contactMessages[option.value] || '✓ Procesando...',
          sender: 'bot',
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botMessage])
        setIsTyping(false)
        return
      }

      // Buscar respuesta personalizada o usar default
      const response = cfg.customResponses[option.value] || getDefaultResponse()
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
        type: response.options ? 'options' : 'text',
        options: response.options?.map(opt => ({
          ...opt,
          icon: getIconForOption(opt.value)
        })),
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    const input = inputValue.toLowerCase()
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const response = getIntelligentResponse(input)

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
        type: response.options ? 'options' : 'text',
        options: response.options?.map(opt => ({
          ...opt,
          icon: getIconForOption(opt.value)
        })),
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1200 + Math.random() * 600) // Variación natural en tiempo de respuesta
  }

  // Sistema de respuesta inteligente
  const getIntelligentResponse = (input: string): { text: string; options?: Array<{ label: string; value: string }> } => {
    // 1. SALUDOS
    if (input.match(/\b(hola|hey|buenos días|buenas tardes|buenas noches|saludos|qué tal)\b/i)) {
      return {
        text: '¡Hola! 👋 Qué bueno verte por aquí.\n\nEstoy para ayudarte con lo que necesites. Puedo guiarte por el sitio, responder dudas o conectarte directamente con el equipo.\n\n¿Qué te trae hoy?',
        options: [
          { label: 'Conocer servicios', value: 'services' },
          { label: 'Hablar con alguien', value: 'talk' },
          { label: 'Solo estoy explorando', value: 'info' },
        ]
      }
    }

    // 2. PREGUNTAS SOBRE PRECIOS
    if (input.match(/\b(precio|precios|costo|costos|cuánto cuesta|cuanto cuesta|tarifa|tarifas|plan|planes)\b/i)) {
      return {
        text: '💰 Excelente pregunta.\n\nLos precios varían según lo que necesites. Cada proyecto es único y nos gusta crear soluciones a medida.\n\nLo mejor es que hables directamente con el equipo para darte una cotización precisa y personalizada.',
        options: [
          { label: 'Hablar para cotizar', value: 'whatsapp' },
          { label: 'Agendar llamada', value: 'video' },
          { label: 'Enviar email', value: 'email' },
        ]
      }
    }

    // 3. PREGUNTAS SOBRE SERVICIOS/PRODUCTOS
    if (input.match(/\b(servicio|servicios|producto|productos|hacen|ofrecen|venden|qué hacen|que hacen)\b/i)) {
      return cfg.customResponses.services || getDefaultResponse()
    }

    // 4. CONTACTO/HABLAR
    if (input.match(/\b(contacto|contactar|hablar|llamar|comunicar|whatsapp|email|teléfono|telefono)\b/i)) {
      return cfg.customResponses.contact || cfg.customResponses.talk || getDefaultResponse()
    }

    // 5. PREGUNTAS SOBRE UBICACIÓN
    if (input.match(/\b(dónde|donde|ubicación|ubicacion|dirección|direccion|encuentro|están)\b/i)) {
      const locationInfo = findInSiteContent(input, ['ubicación', 'dirección', 'ciudad', 'país'])
      if (locationInfo) {
        return {
          text: `📍 Según veo en el sitio:\n\n${locationInfo}\n\n¿Necesitas más detalles o prefieres contactarlos directamente?`,
          options: [
            { label: 'Contactar ahora', value: 'whatsapp' },
            { label: 'Más información', value: 'info' },
          ]
        }
      }
    }

    // 6. PREGUNTAS SOBRE HORARIOS
    if (input.match(/\b(horario|horarios|hora|horas|abierto|abiertos|atienden|atención|atencion)\b/i)) {
      const scheduleInfo = findInSiteContent(input, ['horario', 'lunes', 'martes', 'abierto', 'atención'])
      if (scheduleInfo) {
        return {
          text: `🕐 Encontré esto:\n\n${scheduleInfo}\n\n¿Necesitas agendar algo?`,
          options: [
            { label: 'Agendar llamada', value: 'video' },
            { label: 'Contactar ahora', value: 'whatsapp' },
          ]
        }
      }
      return {
        text: '🕐 No veo horarios específicos en el sitio, pero puedes contactarlos directamente y ellos te confirman su disponibilidad.\n\n¿Cómo prefieres contactarlos?',
        options: [
          { label: 'WhatsApp', value: 'whatsapp' },
          { label: 'Email', value: 'email' },
          { label: 'Videollamada', value: 'video' },
        ]
      }
    }

    // 7. DEMO/PRUEBA
    if (input.match(/\b(demo|prueba|trial|probar|demostración|demostracion|ejemplo)\b/i)) {
      return {
        text: '🎯 ¡Perfecto! Las demos son la mejor forma de ver todo en acción.\n\nPuedes agendar una demo personalizada o el equipo puede mostrarte todo por WhatsApp. Tú decides.',
        options: [
          { label: 'Agendar demo', value: 'video' },
          { label: 'Ver por WhatsApp', value: 'whatsapp' },
          { label: 'Más info primero', value: 'info' },
        ]
      }
    }

    // 8. AYUDA GENERAL
    if (input.match(/\b(ayuda|ayúdame|ayudame|necesito|requiero|busco)\b/i)) {
      return {
        text: '🤝 Claro, estoy aquí para ayudarte.\n\nPuedo responder dudas sobre servicios, precios, ubicación o lo que necesites. También puedo conectarte directamente con el equipo.\n\n¿Qué necesitas específicamente?',
        options: [
          { label: 'Hablar con el equipo', value: 'whatsapp' },
          { label: 'Conocer servicios', value: 'services' },
          { label: 'Agendar llamada', value: 'video' },
        ]
      }
    }

    // 9. BÚSQUEDA EN CONTENIDO DEL SITIO
    if (cfg.siteContent && input.length > 10) {
      const relevantContent = findRelevantContent(input, cfg.siteContent)
      if (relevantContent) {
        return {
          text: `He revisado el sitio y encontré esto que podría interesarte:\n\n"${relevantContent}"\n\n¿Te ayuda esto o necesitas algo más específico?`,
          options: [
            { label: 'Hablar con alguien', value: 'whatsapp' },
            { label: 'Ver más info', value: 'info' },
          ]
        }
      }
    }

    // 10. FALLBACK INTELIGENTE
    return {
      text: 'Mmm, interesante pregunta. 🤔\n\nNo tengo una respuesta exacta ahora, pero el equipo seguro puede ayudarte mejor que yo.\n\n¿Quieres que te conecte con ellos?',
      options: [
        { label: 'Sí, conectarme', value: 'whatsapp' },
        { label: 'Agendar llamada', value: 'video' },
        { label: 'Enviar email', value: 'email' },
      ]
    }
  }

  // Buscar contenido relevante en el sitio
  const findInSiteContent = (query: string, keywords: string[]): string | null => {
    if (!cfg.siteContent) return null

    const sentences = cfg.siteContent.split(/[.!?\n]\s+/)
    for (const sentence of sentences) {
      const lowerSentence = sentence.toLowerCase()
      if (keywords.some(keyword => lowerSentence.includes(keyword.toLowerCase()))) {
        const cleaned = sentence.trim()
        return cleaned.length > 15 ? cleaned.slice(0, 150) + (cleaned.length > 150 ? '...' : '') : null
      }
    }
    return null
  }

  const handleContactRedirect = (type: string) => {
    let url = ''

    switch (type) {
      case 'whatsapp': {
        const message = encodeURIComponent(`Hola, vengo del sitio web de ${cfg.companyName}`)
        url = `https://wa.me/${cfg.whatsappNumber}?text=${message}`
        break
      }
      case 'phone':
        url = `tel:${cfg.phone}`
        break
      case 'video':
        url = cfg.calendlyUrl
        break
      case 'email':
        url = `mailto:${cfg.email}?subject=Consulta desde ${cfg.companyName}`
        break
    }

    if (url) window.open(url, '_blank')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // ============================================================================
  // UTILIDADES
  // ============================================================================

  const getDefaultResponse = (): { text: string; options?: Array<{ label: string; value: string }> } => {
    const responses: Array<{ text: string; options: Array<{ label: string; value: string }> }> = [
      {
        text: 'Entiendo lo que necesitas. 💭\n\nDejaría que el equipo te ayude directamente, ellos tienen todas las respuestas.\n\n¿Cómo prefieres conectar?',
        options: [
          { label: 'WhatsApp (rápido)', value: 'whatsapp' },
          { label: 'Agendar llamada', value: 'video' },
          { label: 'Enviar email', value: 'email' },
        ]
      },
      {
        text: 'Buena pregunta. 🤔\n\nPara darte una respuesta precisa, mejor hablemos directamente. Así te puedo ayudar mejor.\n\n¿Qué prefieres?',
        options: [
          { label: 'Hablar por WhatsApp', value: 'whatsapp' },
          { label: 'Videollamada', value: 'video' },
          { label: 'Email', value: 'email' },
        ]
      }
    ]
    const randomIndex = Math.floor(Math.random() * responses.length)
    return responses[randomIndex]!
  }

  const getIconForOption = (value: string) => {
    const icons: Record<string, React.ComponentType<{ className?: string }>> = {
      whatsapp: Phone,
      phone: Phone,
      video: Video,
      email: Mail,
    }
    return icons[value]
  }

  const findRelevantContent = (query: string, content: string): string | null => {
    const words = query.toLowerCase().split(' ').filter(w => w.length > 3)
    const sentences = content.split(/[.!?]\s+/)

    for (const sentence of sentences) {
      const lowerSentence = sentence.toLowerCase()
      if (words.some(word => lowerSentence.includes(word))) {
        return sentence.trim().slice(0, 200) + '...'
      }
    }

    return null
  }

  const filteredQuestions = cfg.quickQuestions.filter(q =>
    q.question.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <>
      {/* Botón flotante - Estética EXACTA del ChatBot del homepage */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-[100] w-16 h-16 rounded-full transition-all flex items-center justify-center text-white group relative overflow-hidden"
          aria-label={`Abrir ${cfg.botName}`}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 100,
            width: '64px',
            height: '64px',
            background: `linear-gradient(to bottom right, ${cfg.primaryColor}, ${cfg.secondaryColor})`,
            boxShadow: `0 0 20px ${cfg.primaryColor}66, 0 0 40px ${cfg.primaryColor}33`
          }}
        >
          {/* Rotating gradient rings */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(from 0deg, transparent 0deg, ${cfg.primaryColor}80 90deg, ${cfg.secondaryColor}80 180deg, transparent 270deg)`,
              zIndex: 1
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(from 180deg, transparent 0deg, ${cfg.secondaryColor}66 90deg, ${cfg.primaryColor}66 180deg, transparent 270deg)`,
              zIndex: 1
            }}
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Divine glow effect */}
          <motion.div
            className="absolute inset-[-20px] rounded-full blur-2xl"
            style={{
              background: `radial-gradient(circle, ${cfg.primaryColor}66 0%, ${cfg.secondaryColor}4d 50%, transparent 70%)`,
              zIndex: 0
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.9, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Sparkle particles */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full shadow-lg"
              style={{
                top: '50%',
                left: '50%',
                background: i % 2 === 0 ? cfg.primaryColor : cfg.secondaryColor,
                boxShadow: i % 2 === 0
                  ? `0 0 10px ${cfg.primaryColor}e6, 0 0 20px ${cfg.primaryColor}80`
                  : `0 0 10px ${cfg.secondaryColor}e6, 0 0 20px ${cfg.secondaryColor}80`,
                zIndex: 2
              }}
              animate={{
                x: [0, Math.cos((i * Math.PI) / 4) * 35],
                y: [0, Math.sin((i * Math.PI) / 4) * 35],
                opacity: [0, 1, 0.8, 0],
                scale: [0, 1.2, 1, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Icon container */}
          <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 50 }}>
            <div
              className="relative flex items-center justify-center backdrop-blur-sm w-14 h-14 rounded-full"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                border: `1px solid ${cfg.primaryColor}4d`
              }}
            >
              <Bot
                className="w-7 h-7 group-hover:scale-110 transition-transform"
                style={{
                  filter: `drop-shadow(0 0 8px ${cfg.primaryColor}cc)`,
                  color: '#FFFFFF'
                }}
              />
            </div>
          </div>

          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
            style={{ zIndex: 3 }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          />
        </button>
      )}

      {/* Ventana del chatbot */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[60] w-[90vw] max-w-md h-[700px] bg-white border-2 border-gray-200 rounded-lg shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header profesional */}
            <div
              className="relative border-b-2 p-4"
              style={{
                borderColor: cfg.primaryColor,
                background: '#FBFAF8'
              }}
            >
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="w-12 h-12 rounded-full flex items-center justify-center p-0.5"
                    style={{
                      background: `linear-gradient(to right, ${cfg.primaryColor}, ${cfg.secondaryColor})`
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center shadow-md">
                      <Bot
                        className="w-6 h-6"
                        style={{
                          color: cfg.primaryColor
                        }}
                      />
                    </div>
                  </motion.div>
                  <div>
                    <h3 className="text-gray-900 font-bold flex items-center gap-2">
                      {cfg.botName}
                      <CheckCircle2
                        className="w-4 h-4"
                        style={{
                          color: cfg.primaryColor
                        }}
                      />
                    </h3>
                    <p className="text-xs text-gray-600 flex items-center gap-1">
                      <span
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{
                          backgroundColor: cfg.primaryColor,
                          boxShadow: `0 0 6px ${cfg.primaryColor}cc`
                        }}
                      />
                      En línea • Respuesta inmediata
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Mensajes */}
            <div className="flex-1 overflow-y-auto p-4 relative">
              {/* Botón flotante para volver al inicio - aparece cuando hay varios mensajes */}
              {messages.length > 2 && (
                <motion.button
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => {
                    setMessages([{
                      id: Date.now().toString(),
                      text: cfg.welcomeMessage,
                      sender: 'bot',
                      timestamp: new Date(),
                      type: 'text'
                    }])
                  }}
                  className="sticky top-0 left-1/2 -translate-x-1/2 z-10 mb-4 px-4 py-2 bg-white border-2 rounded-sm text-xs font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                  style={{
                    borderColor: cfg.primaryColor,
                    color: cfg.primaryColor
                  }}
                >
                  ↻ Nueva consulta
                </motion.button>
              )}
              <div className="space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 25,
                    delay: index * 0.03
                  }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-4 py-3 ${
                      message.sender === 'user'
                        ? 'text-white shadow-md'
                        : 'bg-gray-50 text-gray-900 border border-gray-200'
                    }`}
                    style={message.sender === 'user' ? {
                      background: `linear-gradient(to right, ${cfg.primaryColor}, ${cfg.secondaryColor})`,
                      boxShadow: `0 2px 8px ${cfg.primaryColor}33`
                    } : {}}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                    <p className="text-xs opacity-50 mt-2">
                      {message.timestamp.toLocaleTimeString('es-MX', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>

                    {/* Opciones */}
                    {message.options && message.options.length > 0 && (
                      <div className="mt-3 space-y-2 pt-3 border-t border-gray-300">
                        {message.options.map((option, optIndex) => (
                          <motion.button
                            key={optIndex}
                            onClick={() => handleOptionClick(option)}
                            className="w-full flex items-center justify-start py-2.5 px-3 border-2 rounded-sm font-medium text-sm transition-all group hover:scale-[1.02]"
                            style={{
                              borderColor: cfg.primaryColor,
                              color: cfg.primaryColor
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = cfg.primaryColor
                              e.currentTarget.style.color = 'white'
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent'
                              e.currentTarget.style.color = cfg.primaryColor
                            }}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + optIndex * 0.08 }}
                          >
                            {option.icon && <option.icon className="w-4 h-4 mr-2" />}
                            <span className="flex-1 text-left text-sm">{option.label}</span>
                            <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </motion.button>
                        ))}
                      </div>
                    )}

                    {/* Botón volver al menú principal - solo para mensajes del bot con opciones */}
                    {message.sender === 'bot' && message.options && message.options.length > 0 && index === messages.length - 1 && (
                      <motion.button
                        onClick={() => {
                          setMessages([{
                            id: Date.now().toString(),
                            text: cfg.welcomeMessage,
                            sender: 'bot',
                            timestamp: new Date(),
                            type: 'text'
                          }])
                        }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-3 w-full flex items-center justify-center py-2 px-3 border border-gray-300 rounded-sm text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-400 transition-all"
                      >
                        ← Volver al menú principal
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center gap-1.5 px-4 py-2.5 bg-gray-100 rounded-lg border border-gray-200">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-bounce"
                      style={{
                        backgroundColor: `${cfg.primaryColor}80`,
                        animationDelay: '-0.32s',
                        animationDuration: '1.4s'
                      }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-bounce"
                      style={{
                        backgroundColor: `${cfg.primaryColor}80`,
                        animationDelay: '-0.16s',
                        animationDuration: '1.4s'
                      }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-bounce"
                      style={{
                        backgroundColor: `${cfg.primaryColor}80`,
                        animationDuration: '1.4s'
                      }}
                    />
                  </div>
                </motion.div>
              )}

              {/* Preguntas rápidas */}
              {messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar información..."
                      className="w-full pl-10 pr-3 py-2.5 border-2 border-gray-200 rounded-sm bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-[var(--focus-color)] text-sm font-medium"
                      style={{
                        '--focus-color': cfg.primaryColor
                      } as React.CSSProperties}
                    />
                  </div>
                  <p className="text-xs text-gray-600 mb-2 font-semibold uppercase tracking-wide">
                    Temas de interés:
                  </p>
                  {filteredQuestions.map((question, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleQuickQuestion(question)}
                      className="w-full flex items-center justify-start py-3 px-4 border-2 rounded-sm transition-all group font-medium text-sm hover:scale-[1.02]"
                      style={{
                        borderColor: '#E5E7EB',
                        color: cfg.primaryColor
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = cfg.primaryColor
                        e.currentTarget.style.background = `${cfg.primaryColor}0a`
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#E5E7EB'
                        e.currentTarget.style.background = 'transparent'
                      }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <span className="flex-1 text-left text-sm">{question.question}</span>
                      <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                  ))}
                </motion.div>
              )}

              <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input */}
            <div className="border-t-2 p-4 bg-gray-50" style={{ borderColor: '#E5E7EB' }}>
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Escribe tu consulta..."
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-sm bg-white text-gray-900 placeholder-gray-500 focus:outline-none text-sm font-medium"
                  style={{
                    borderColor: inputValue.trim() ? cfg.primaryColor : '#E5E7EB'
                  }}
                />
                <motion.button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-3 disabled:opacity-50 disabled:cursor-not-allowed rounded-sm text-white font-semibold transition-all shadow-md"
                  style={{
                    background: `linear-gradient(to right, ${cfg.primaryColor}, ${cfg.secondaryColor})`,
                    boxShadow: `0 2px 8px ${cfg.primaryColor}33`
                  }}
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
              <p className="text-xs text-gray-600 mt-3 text-center font-medium">
                Powered by <span className="font-bold" style={{ color: cfg.primaryColor }}>Superdot</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
