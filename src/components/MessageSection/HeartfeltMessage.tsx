// src/components/MessageSection/HeartfeltMessage.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart,
  Star,
  Sparkles,
  PenTool,
  Feather,
  Lock,
  Unlock,
  BookOpen,
  MessageSquare,
  Send,
  Target
} from 'lucide-react'

const birthdayMessage = `Happy Birthday, my love 🤍

It's hard to believe that it's been over two years since you walked into my life and quietly became my whole world. Even harder to believe that despite the distance, the silence, and the long days without seeing, meeting, or even hearing your voice for more than a year and a half… my love for you has never faded. If anything, it has only grown deeper with every passing day.

Distance taught me something beautiful — that real love doesn't depend on presence, conversations, or moments we share physically. It lives in the heart, in memories, in patience, and in hope. And you live in my heart in ways words will never fully explain. You are my comfort, my strength, my safe place, even from miles away.

On your special day, I just want you to know how incredibly loved you are. You mean more to me than the world itself. I carry you with me in every prayer, every dream, and every quiet moment. No matter how far apart we are right now, my heart has always been and will always be right next to yours.

May this year bring you happiness, peace, success, and everything your heart desires. Until the day I can finally see you again, hold your hand, and celebrate moments like this together — know that my love is constant, loyal, and endlessly yours.

Happy Birthday, my wonderful man, my hero, and my everything. ❤️`

export default function HeartfeltMessage() {
  const [isLocked, setIsLocked] = useState(true)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showHearts, setShowHearts] = useState(false)
  const [revealedLines, setRevealedLines] = useState<number[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  
  const messageContainerRef = useRef<HTMLDivElement>(null)
  const messageLines = birthdayMessage.split('\n')

  // Handle unlock
  const handleUnlock = () => {
    setIsLocked(false)
    startMessageReveal()
  }

  // Start typing animation
  const startMessageReveal = () => {
    setIsTyping(true)
    setDisplayedText('')
    setRevealedLines([])
    setCurrentLine(0)
    
    typeMessageLine(0)
  }

  // Type each line with delay
  const typeMessageLine = (lineIndex: number) => {
    if (lineIndex >= messageLines.length) {
      setIsTyping(false)
      setShowHearts(true)
      return
    }

    const line = messageLines[lineIndex]
    setCurrentLine(lineIndex)
    
    let charIndex = 0
    const typeChar = () => {
      if (charIndex <= line.length) {
        const currentText = line.substring(0, charIndex)
        setDisplayedText(prev => {
          // Replace the current line with new typed content
          const lines = prev.split('\n')
          lines[lineIndex] = currentText
          return lines.join('\n')
        })
        charIndex++
        setTimeout(typeChar, line.length > 50 ? 20 : 30) // Faster typing for shorter lines
      } else {
        // Line complete
        setRevealedLines(prev => [...prev, lineIndex])
        setTimeout(() => {
          // Add line break and move to next line
          setDisplayedText(prev => prev + '\n')
          typeMessageLine(lineIndex + 1)
        }, 500) // Pause between lines
      }
    }
    
    typeChar()
  }

  // Create heart particles
  const heartParticles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: i * 0.1,
    size: Math.random() * 20 + 10
  }))

  // Parallax effect for background elements
  useEffect(() => {
    const handleScroll = () => {
      const container = messageContainerRef.current
      if (!container) return
      
      const rect = container.getBoundingClientRect()
      const scrollY = window.scrollY
      const elementTop = rect.top + scrollY
      const elementCenter = elementTop + rect.height / 2
      const scrollProgress = (window.scrollY - elementTop + window.innerHeight / 2) / rect.height
      
      // You can add more parallax effects here
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="message" className="min-h-screen py-24 bg-gradient-to-b from-dark-900 to-dark-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Hearts Background */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/10"
            initial={{ y: 100, x: Math.random() * 100, rotate: 0 }}
            animate={{
              y: -100,
              x: Math.random() * 100,
              rotate: 360,
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 40 + 20}px`,
            }}
          >
            ❤️
          </motion.div>
        ))}
        
        {/* Animated Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full filter blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-secondary/10 to-accent/10 rounded-full filter blur-3xl animate-float-medium" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid-pattern bg-[size:50px_50px] opacity-5" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <Feather className="w-8 h-8 text-primary animate-pulse-soft" />
            <span className="text-primary font-semibold tracking-widest text-lg uppercase bg-gradient-to-r from-primary/20 to-accent/20 px-6 py-2 rounded-full">
              Heart to Heart
            </span>
            <MessageSquare className="w-8 h-8 text-accent fill-accent/20" />
          </div>
          
          <h2 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-gradient block">A Message</span>
            <span className="text-gradient-accent block">From My Heart</span>
          </h2>
          
          <p className="text-2xl text-light/80 max-w-3xl mx-auto italic font-serif">
            Words that come straight from the deepest part of my soul
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Main Message Container */}
          <div className="relative">
            {/* Locked State */}
            <AnimatePresence>
              {isLocked ? (
                <motion.div
                  key="locked"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative"
                >
                  {/* Lock Screen */}
                  <div className="bg-gradient-to-br from-dark/80 to-dark-800/90 backdrop-blur-xl rounded-3xl p-12 border border-primary/30 shadow-2xl">
                    {/* Lock Icon */}
                    <div className="flex flex-col items-center justify-center py-16">
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatType: "reverse",
                        }}
                        className="relative mb-8"
                      >
                        <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center">
                          <Lock className="w-16 h-16 text-primary" />
                        </div>
                        <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full" />
                      </motion.div>
                      
                      <h3 className="text-4xl font-bold text-light mb-4">
                        A Secret Message Awaits
                      </h3>
                      <p className="text-xl text-light/70 mb-12 max-w-md text-center">
                        This message holds my deepest feelings for you. 
                        Click the heart to unlock what's in my heart.
                      </p>
                      
                      {/* Unlock Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleUnlock}
                        className="relative group"
                      >
                        <div className="relative">
                          {/* Heart Button */}
                          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-neon">
                            <Heart className="w-12 h-12 text-white fill-white" />
                          </div>
                          
                          {/* Pulsing Ring */}
                          <motion.div
                            className="absolute inset-0 rounded-full border-2 border-primary/50"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.5, 0, 0.5],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                            }}
                          />
                        </div>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-4 text-sm text-light/60"
                        >
                          Click to unlock my heart
                        </motion.div>
                      </motion.button>
                      
                      {/* Hint */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="mt-8 p-4 rounded-lg bg-dark-700/50 border border-primary/20"
                      >
                        <div className="flex items-center gap-2 text-primary/70">
                          <Target className="w-4 h-4" />
                          <span className="text-sm font-mono">Hint: The password is in your heart</span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Unlocked Message */
                <motion.div
                  key="unlocked"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="relative"
                  ref={messageContainerRef}
                >
                  {/* Celebration Confetti */}
                  {showHearts && (
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      {heartParticles.map((heart) => (
                        <motion.div
                          key={heart.id}
                          className="absolute text-secondary"
                          initial={{ 
                            y: 100, 
                            x: heart.x, 
                            scale: 0, 
                            rotate: 0 
                          }}
                          animate={{ 
                            y: -100, 
                            x: heart.x + Math.sin(heart.id) * 50,
                            scale: [0, 1, 0],
                            rotate: 360,
                          }}
                          transition={{
                            duration: 3,
                            delay: heart.delay,
                            ease: "easeOut",
                          }}
                          style={{
                            left: `${heart.x}%`,
                            fontSize: `${heart.size}px`,
                          }}
                        >
                          ❤️
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Message Container */}
                  <div className="relative">
                    {/* Decorative Elements */}
                    <div className="absolute -top-6 -left-6">
                      <Sparkles className="w-12 h-12 text-primary/30" />
                    </div>
                    <div className="absolute -bottom-6 -right-6">
                      <PenTool className="w-12 h-12 text-accent/30" />
                    </div>
                    
                    {/* Main Message Card */}
                    <div className="bg-gradient-to-br from-dark/90 to-dark-900/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-primary/30 shadow-2xl">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-8 pb-8 border-b border-primary/20">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <Unlock className="w-10 h-10 text-green-500" />
                            <div className="absolute inset-0 bg-green-500/10 blur-sm rounded-full" />
                          </div>
                          <div>
                            <h3 className="text-3xl font-bold text-light">Message Unlocked 🗝️</h3>
                            <p className="text-light/60">From my heart to yours</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
                            <span className="text-primary font-mono">
                              {currentLine + 1}/{messageLines.length} lines
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Message Content */}
                      <div className="relative min-h-[500px]">
                        {/* Handwriting-style message */}
                        <div className="relative">
                          {/* Decorative Corner */}
                          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary/30" />
                          <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-primary/30" />
                          <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-primary/30" />
                          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary/30" />
                          
                          {/* Message Text */}
                          <div className="p-6 md:p-8 bg-dark-800/30 rounded-2xl border border-primary/10">
                            <pre className="font-serif text-xl md:text-2xl text-light/90 leading-relaxed whitespace-pre-wrap tracking-wide">
                              {displayedText}
                              {isTyping && (
                                <motion.span
                                  animate={{ opacity: [1, 0] }}
                                  transition={{ repeat: Infinity, duration: 0.8 }}
                                  className="ml-1 text-primary"
                                >
                                  ▋
                                </motion.span>
                              )}
                            </pre>
                            
                            {/* Handwriting Effect Overlay */}
                            <div className="absolute inset-0 pointer-events-none">
                              <svg width="100%" height="100%" className="opacity-10">
                                <defs>
                                  <pattern id="handwritingPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                                    <path d="M0,20 L20,0" stroke="currentColor" strokeWidth="0.5" />
                                  </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#handwritingPattern)" />
                              </svg>
                            </div>
                          </div>
                        </div>

                        {/* Progress Indicator */}
                        <div className="mt-8">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${isTyping ? 'bg-green-500 animate-pulse' : 'bg-accent'}`} />
                              <span className="text-sm text-light/60">
                                {isTyping ? 'Writing in progress...' : 'Message complete'}
                              </span>
                            </div>
                            <div className="text-sm text-light/40 font-mono">
                              {Math.round((displayedText.length / birthdayMessage.length) * 100)}%
                            </div>
                          </div>
                          <div className="h-1 bg-dark-700 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                              initial={{ width: '0%' }}
                              animate={{ width: `${(displayedText.length / birthdayMessage.length) * 100}%` }}
                              transition={{ duration: 0.1 }}
                            />
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-4 mt-12">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={startMessageReveal}
                            className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold flex items-center gap-2"
                          >
                            <Send className="w-4 h-4" />
                            Re-read Message
                          </motion.button>
                          
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsLocked(true)}
                            className="px-6 py-3 rounded-full bg-dark-700 text-light hover:text-primary border border-primary/30 hover:border-primary transition-colors"
                          >
                            <Lock className="w-4 h-4 inline mr-2" />
                            Lock Again
                          </motion.button>
                          
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowHearts(!showHearts)}
                            className="px-6 py-3 rounded-full bg-accent/10 text-accent border border-accent/30 hover:bg-accent/20 transition-colors"
                          >
                            <Sparkles className="w-4 h-4 inline mr-2" />
                            {showHearts ? 'Hide Hearts' : 'Show Hearts'}
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Side Notes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-6 border border-primary/20"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <BookOpen className="w-6 h-6 text-primary" />
                        <h4 className="font-bold text-light">Every Word True</h4>
                      </div>
                      <p className="text-light/70 text-sm">
                        Each sentence in this message was written from the deepest corners of my heart. 
                        No filters, no edits—just raw, honest feelings.
                      </p>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-6 border border-secondary/20"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <Heart className="w-6 h-6 text-secondary fill-secondary/20" />
                        <h4 className="font-bold text-light">Across Distance</h4>
                      </div>
                      <p className="text-light/70 text-sm">
                        Written with the hope that these words bridge the distance between us, 
                        carrying my love across every mile that separates us.
                      </p>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-6 border border-accent/20"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <Star className="w-6 h-6 text-accent" />
                        <h4 className="font-bold text-light">Forever Yours</h4>
                      </div>
                      <p className="text-light/70 text-sm">
                        A promise that my love remains constant, unwavering, 
                        and dedicated to you—today, tomorrow, and forever.
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute bottom-10 right-10">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-6xl text-primary/20"
        >
          💌
        </motion.div>
      </div>
      
      <div className="absolute top-10 left-10">
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-6xl text-secondary/20"
        >
          ✨
        </motion.div>
      </div>
    </section>
  )
}