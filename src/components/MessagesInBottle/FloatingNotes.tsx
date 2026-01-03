// src/components/MessagesInBottle/FloatingNotes.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { 
  MessageCircle,
  Mail,
  Paperclip,
  MapPin,
  Calendar,
  Clock,
  Wind,
  Waves,
  Anchor,
  Compass,
  BookOpen,
  Heart,
  Sparkles,
  Sailboat
} from 'lucide-react'

const messages = [
  {
    id: 1,
    content: "Every time I think of you, my heart does a little happy dance.",
    color: "primary",
    icon: "💕",
    date: "June 15",
    location: "In my thoughts",
    fullMessage: "Every time I think of you, my heart does a little happy dance. It's the most beautiful feeling in the world - knowing you exist and that you're mine, even across the distance."
  },
  {
    id: 2,
    content: "You are the missing piece I didn't know I was searching for.",
    color: "secondary",
    icon: "🧩",
    date: "July 22",
    location: "Heart's puzzle",
    fullMessage: "You are the missing piece I didn't know I was searching for. You complete me in ways I never knew were possible, making every part of my life feel whole and meaningful."
  },
  {
    id: 3,
    content: "Distance means so little when someone means so much.",
    color: "accent",
    icon: "🌌",
    date: "August 5",
    location: "Across the stars",
    fullMessage: "Distance means so little when someone means so much. The miles between us fade away when I remember how much you mean to me. You're always close in my heart."
  },
  {
    id: 4,
    content: "Your smile is my favorite sunrise, your laugh my favorite song.",
    color: "neon-green",
    icon: "🌅",
    date: "September 12",
    location: "Morning thoughts",
    fullMessage: "Your smile is my favorite sunrise, your laugh my favorite song. These small moments replay in my mind, lighting up even the darkest days and filling them with your beautiful melody."
  },
  {
    id: 5,
    content: "I carry your heart with me, I carry it in my heart.",
    color: "electric-purple",
    icon: "💝",
    date: "October 3",
    location: "You are the soul of my soul",
    fullMessage: "I carry your heart with me, I carry it in my heart. Every beat reminds me of you, every moment feels shared even when we're apart. You're my constant companion in this journey."
  },
  {
    id: 6,
    content: "You make my soul feel at home, no matter where we are.",
    color: "hot-pink",
    icon: "🏠",
    date: "November 18",
    location: "Soul's home",
    fullMessage: "You make my soul feel at home, no matter where we are. With you, I've found where I truly belong - in the comfort of your love, in the safety of your heart."
  },
  {
    id: 7,
    content: "Every moment apart is just preparation for our next together.",
    color: "cyber-blue",
    icon: "⏳",
    date: "December 25",
    location: "Future dreams",
    fullMessage: "Every moment apart is just preparation for our next together. I count down the days, hours, and minutes until I can be with you again, making each separation worthwhile."
  },
  {
    id: 8,
    content: "My love for you grows stronger with every passing season.",
    color: "primary",
    icon: "🌱",
    date: "January 1",
    location: "Growing love",
    fullMessage: "My love for you grows stronger with every passing season. Like a tree with deep roots, our love withstands every challenge and only becomes more beautiful with time."
  }
]

export default function FloatingNotes() {
  const [activeMessage, setActiveMessage] = useState<number>(1) // Default to first message
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  // Handle mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      
      const rect = containerRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      
      setMousePosition({ x, y })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Calculate parallax offset for each note
  const calculateParallax = (id: number) => {
    const speed = 0.5 + (id % 3) * 0.2
    return {
      x: (mousePosition.x - 50) * speed * 0.1,
      y: (mousePosition.y - 50) * speed * 0.1
    }
  }

  const currentMessage = messages.find(m => m.id === activeMessage) || messages[0]

  return (
    <section id="floating-notes" className="min-h-screen py-24 bg-gradient-to-b from-dark-800 to-dark-900 relative overflow-hidden">
      {/* Ocean Background */}
      <div className="absolute inset-0">
        {/* Ocean Waves */}
        <div className="absolute bottom-0 left-0 right-0 h-48">
          <svg className="w-full h-full" viewBox="0 0 1200 200">
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(0, 245, 255, 0.1)" />
                <stop offset="50%" stopColor="rgba(255, 42, 109, 0.1)" />
                <stop offset="100%" stopColor="rgba(255, 230, 109, 0.1)" />
              </linearGradient>
            </defs>
            <path 
              d="M0,100 C150,200 350,0 500,100 C650,200 850,0 1000,100 L1200,100 L1200,200 L0,200 Z" 
              fill="url(#waveGradient)"
            />
            <path 
              d="M0,150 C200,50 400,250 600,150 C800,50 1000,250 1200,150 L1200,200 L0,200 Z" 
              fill="url(#waveGradient)" 
              opacity="0.7"
            />
          </svg>
        </div>
        
        {/* Underwater Bubbles */}
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-primary/20"
            initial={{ y: 100, x: Math.random() * 100, scale: 0 }}
            animate={{
              y: -100,
              x: Math.random() * 100,
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full filter blur-3xl animate-float-slow" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full filter blur-3xl animate-float-medium" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <Sailboat className="w-8 h-8 text-primary animate-pulse-soft" />
            <span className="text-primary font-semibold tracking-widest text-lg uppercase bg-gradient-to-r from-primary/20 to-cyan-500/20 px-6 py-2 rounded-full">
              Ocean of Messages
            </span>
            <Heart className="w-8 h-8 text-secondary fill-secondary/20" />
          </div>
          
          <h2 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-gradient block">Messages in</span>
            <span className="text-gradient-accent block">Bottles</span>
          </h2>
          
          <p className="text-2xl text-light/80 max-w-3xl mx-auto italic font-serif">
            Little love notes sent across the ocean of time, waiting for you
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[600px]">
            {/* Left Side - Floating Notes */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden border border-primary/30 backdrop-blur-sm"
              ref={containerRef}
            >
              {/* Starry Sky Background */}
              <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900">
                {/* Stars */}
                {Array.from({ length: 50 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full bg-white"
                    animate={{
                      opacity: [0.2, 0.8, 0.2],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2 + Math.random() * 3,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      width: `${Math.random() * 2 + 1}px`,
                      height: `${Math.random() * 2 + 1}px`,
                    }}
                  />
                ))}
                
                {/* Moon */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gradient-to-br from-accent/20 to-yellow-500/20 shadow-lg"
                >
                  <div className="absolute inset-0 rounded-full border border-accent/30" />
                </motion.div>
              </div>

              {/* Floating Notes */}
              {messages.map((message, index) => {
                const parallax = calculateParallax(message.id)
                const rotation = (index % 5) * 5 - 10
                const isActive = activeMessage === message.id
                
                return (
                  <motion.div
                    key={message.id}
                    className="absolute cursor-pointer group"
                    initial={{ 
                      y: 100, 
                      x: `${10 + (index * 11)}%`,
                      rotate: rotation,
                      scale: 0 
                    }}
                    animate={{ 
                      y: [100, -100, 100],
                      rotate: [rotation, rotation + 5, rotation],
                      scale: 1,
                    }}
                    transition={{
                      y: {
                        duration: 20 + index * 2,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      rotate: {
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      scale: {
                        duration: 0.5,
                        delay: index * 0.1,
                      }
                    }}
                    style={{
                      x: `${10 + (index * 11)}%`,
                      filter: `drop-shadow(0 0 ${isActive ? '20px' : '10px'} var(--${message.color}))`,
                    }}
                    whileHover={{ 
                      scale: 1.2,
                      rotate: 0,
                      zIndex: 100,
                      transition: { duration: 0.3 }
                    }}
                    onClick={() => setActiveMessage(message.id)}
                  >
                    {/* Note Paper */}
                    <div className={`relative p-4 rounded-lg w-44 h-44 bg-gradient-to-br from-dark/90 to-dark-800/90 border-2 ${isActive ? `border-${message.color} shadow-neon` : `border-${message.color}/40`} backdrop-blur-sm transition-all duration-300`}>
                      {/* Active Indicator */}
                      {isActive && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center z-20">
                          <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                        </div>
                      )}
                      
                      {/* Note Corner */}
                      <div className="absolute top-2 right-2 w-8 h-8">
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent/50" />
                      </div>
                      
                      {/* Message Icon */}
                      <div className="text-2xl mb-2">{message.icon}</div>
                      
                      {/* Message Preview */}
                      <p className="text-xs text-light/80 line-clamp-4 mb-2">
                        {message.content}
                      </p>
                      
                      {/* Date & Location */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between text-[10px] text-light/50">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-2.5 h-2.5" />
                            <span>{message.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5" />
                            <span>{message.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Glow Effect */}
                      <div className={`absolute -inset-1 bg-${message.color}/10 blur-md rounded-lg -z-10 group-hover:opacity-100 ${isActive ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`} />
                      
                      {/* Paperclip */}
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Paperclip className="w-5 h-5 text-accent/50" />
                      </div>
                    </div>
                  </motion.div>
                )
              })}

              {/* Ocean Surface Reflection */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
              
              {/* Instructions */}
              <div className="absolute bottom-4 left-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-900/70 backdrop-blur-sm border border-primary/20">
                  <MessageCircle className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs text-light/60">
                    Click any note to read
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Message Reader */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="h-full bg-gradient-to-br from-dark/90 to-dark-800/90 backdrop-blur-xl rounded-3xl p-8 border border-accent/30 shadow-2xl flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-primary/20">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${currentMessage.color}/20 to-${currentMessage.color}/10 flex items-center justify-center border border-${currentMessage.color}/30`}>
                      <span className="text-2xl">{currentMessage.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-light">Love Note #{currentMessage.id}</h3>
                      <div className="flex items-center gap-4 mt-1">
                        <div className="flex items-center gap-1 text-light/60">
                          <Calendar className="w-3.5 h-3.5" />
                          <span className="text-sm">{currentMessage.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-light/60">
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="text-sm">{currentMessage.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30">
                      <span className="text-primary text-sm font-mono">
                        {activeMessage}/{messages.length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Message Content */}
                <div className="flex-1 relative">
                  {/* Decorative Border */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary/20" />
                  <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-primary/20" />
                  <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-primary/20" />
                  <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary/20" />
                  
                  {/* Message Container */}
                  <div className="h-full bg-dark-800/30 rounded-2xl border border-primary/10 p-6 relative overflow-hidden">
                    {/* Message Text */}
                    <div className="relative z-10">
                      <p className="text-xl text-light/90 leading-relaxed italic font-serif mb-6">
                        "{currentMessage.fullMessage}"
                      </p>
                      
                      <div className="flex items-center gap-2 mt-8">
                        <div className="w-1 h-1 rounded-full bg-primary" />
                        <div className="w-1 h-1 rounded-full bg-secondary" />
                        <div className="w-1 h-1 rounded-full bg-accent" />
                        <span className="text-sm text-light/40 ml-2">
                          A message from my heart to yours
                        </span>
                      </div>
                    </div>
                    
                    {/* Watermark Pattern */}
                    <div className="absolute inset-0 pointer-events-none opacity-5">
                      <svg width="100%" height="100%" className="opacity-20">
                        <defs>
                          <pattern id="watermarkPattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                            <path d="M0,50 L50,0" stroke="currentColor" strokeWidth="1" />
                            <path d="M0,0 L50,50" stroke="currentColor" strokeWidth="1" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#watermarkPattern)" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-dark-700">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Wind className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-light/60">Carried by</div>
                        <div className="text-light font-medium">Winds of Love</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Compass className="w-5 h-5 text-accent" />
                      <div>
                        <div className="text-sm text-light/60">Destination</div>
                        <div className="text-light font-medium">Your Heart ❤️</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Navigation */}
                  <div className="flex items-center justify-between mt-6">
                    <button
                      onClick={() => setActiveMessage(prev => prev > 1 ? prev - 1 : messages.length)}
                      className="px-4 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-light hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <Anchor className="w-4 h-4 rotate-90" />
                      Previous Note
                    </button>
                    
                    <button
                      onClick={() => setActiveMessage(prev => prev < messages.length ? prev + 1 : 1)}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white hover:shadow-neon transition-all flex items-center gap-2"
                    >
                      Next Note
                      <Anchor className="w-4 h-4 -rotate-90" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                  <h4 className="font-bold text-light">Personal Notes</h4>
                </div>
                <p className="text-light/70 text-sm">
                  Each message was written with you in mind, carrying a piece of my heart across the distance between us.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl p-6 border border-secondary/20">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-6 h-6 text-secondary" />
                  <h4 className="font-bold text-light">Timeless Love</h4>
                </div>
                <p className="text-light/70 text-sm">
                  These messages float through time, waiting for the perfect moment to reach you with their heartfelt words.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl p-6 border border-accent/20">
                <div className="flex items-center gap-3 mb-4">
                  <Waves className="w-6 h-6 text-accent" />
                  <h4 className="font-bold text-light">Ocean Journey</h4>
                </div>
                <p className="text-light/70 text-sm">
                  Like messages in bottles, these notes travel across the vast ocean of time to deliver love directly to you.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sailing Boat */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -10, 0],
          rotate: [0, 5, 0, -5, 0],
        }}
        transition={{
          x: {
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          },
          y: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }
        }}
        className="absolute bottom-32 left-10"
      >
        <div className="relative">
          {/* Boat */}
          <div className="w-24 h-12 bg-gradient-to-r from-accent/30 to-yellow-500/30 rounded-t-lg">
            {/* Sail */}
            <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
              <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[40px] border-l-transparent border-r-transparent border-b-primary/30" />
            </div>
          </div>
          {/* Wake */}
          <div className="absolute -bottom-4 left-0 right-0 h-2 bg-primary/10 blur-sm rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}