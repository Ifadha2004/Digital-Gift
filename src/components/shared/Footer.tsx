// src/components/shared/Footer.tsx
'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart,
  Infinity as InfinityIcon, // Renamed to avoid conflict
  Sparkles,
  Stars,
  Moon,
  Sun,
  ArrowUp,
  Target,
  Lock,
  Crown,
  Gem,
  Diamond
} from 'lucide-react'

// Define types for the icons to avoid type issues
interface IconProps {
  className?: string;
}

export default function Footer() {
  const [currentTime, setCurrentTime] = useState<Date>(new Date())
  const [scrollY, setScrollY] = useState<number>(0)
  const [isVisible, setIsVisible] = useState<boolean>(false)

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Check if back to top should be visible
  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })
  }

  // Create infinite love text
  const infiniteLoveText = "I LOVE YOU SO MUCH MY LOVE - forever and ever and ever and ever..."
  const repeatedLoveText = infiniteLoveText.repeat(3)

  // Stats data with proper typing
  const stats = [
    { value: "∞", label: "Infinite Love", color: "primary" as const },
    { value: "100%", label: "Heart Commitment", color: "secondary" as const },
    { value: "24/7", label: "Always Thinking of You", color: "accent" as const },
    { value: "1", label: "Soulmate Found", color: "electric-purple" as const }
  ]

  // Interactive hearts data
  const hearts = ['❤️', '💕', '💖', '💝', '💘']

  return (
    <footer className="relative bg-gradient-to-b from-dark-900 to-black pt-20 pb-10 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Hearts */}
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/20"
            initial={{ y: 100, x: Math.random() * 100, rotate: 0 }}
            animate={{
              y: -100,
              x: Math.random() * 100,
              rotate: 360,
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY, // Changed from Infinity
              ease: "linear",
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 30 + 20}px`,
            }}
          >
            ❤️
          </motion.div>
        ))}

        {/* Glowing Rings */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            {[1, 2, 3, 4, 5].map((ring) => (
              <motion.div
                key={ring}
                className="absolute border-2 border-primary/10 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.1, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY, // Changed from Infinity
                  delay: ring * 0.5,
                }}
                style={{
                  width: `${ring * 200}px`,
                  height: `${ring * 200}px`,
                  left: `-${ring * 100}px`,
                  top: `-${ring * 100}px`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Diamond Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-accent/10"
            animate={{
              y: [0, -50, 0],
              x: [0, Math.sin(i) * 30, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8 + i,
              repeat: Number.POSITIVE_INFINITY, // Changed from Infinity
              ease: "linear",
              delay: i * 0.3,
            }}
            style={{
              left: `${10 + i * 5}%`,
              top: `${20 + (i % 3) * 20}%`,
              fontSize: `${Math.random() * 20 + 10}px`,
            }}
          >
            💎
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Infinite Love Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative mb-16 overflow-hidden"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-pulse" />
          
          {/* Scrolling Text Container */}
          <div className="relative py-8 rounded-3xl border-2 border-primary/30 backdrop-blur-xl overflow-hidden">
            {/* Scrolling Text */}
            <motion.div
              className="flex whitespace-nowrap"
              animate={{
                x: [0, -1000],
              }}
              transition={{
                x: {
                  duration: 30,
                  repeat: Number.POSITIVE_INFINITY, // Changed from Infinity
                  ease: "linear",
                }
              }}
            >
              <div className="flex items-center gap-4">
                <Heart className="w-8 h-8 text-secondary fill-secondary animate-pulse" />
                <span className="text-4xl md:text-5xl font-bold text-gradient-accent">
                  {repeatedLoveText}
                </span>
                <InfinityIcon className="w-8 h-8 text-primary animate-spin-slow" /> {/* Changed from Infinity to InfinityIcon */}
              </div>
            </motion.div>
            
            {/* Gradient Overlay */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-dark-900 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-dark-900 to-transparent" />
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Left Column - Timeless Promise */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-dark/80 to-dark-800/80 backdrop-blur-xl rounded-3xl p-8 border border-primary/30"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Crown className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-light">My Eternal Promise</h3>
                <p className="text-light/60">To you, my everything</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-primary mt-1" />
                <p className="text-light/80">
                  I promise to love you through every moment, celebrate every victory, 
                  and stand by you through every challenge.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-secondary mt-1" />
                <p className="text-light/80">
                  My heart is forever locked with yours, no key exists to separate what destiny has joined.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Gem className="w-5 h-5 text-accent mt-1" />
                <p className="text-light/80">
                  You are the rarest gem in my universe, more precious than any treasure this world could offer.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Middle Column - Real Time */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-br from-dark/80 to-dark-800/80 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-secondary to-accent flex items-center justify-center">
                  <Stars className="w-7 h-7 text-white" />
                </div>
                <div className="absolute -inset-3 bg-secondary/20 blur-xl rounded-full" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-light">This Moment in Time</h3>
                <p className="text-light/60">As love continues to grow</p>
              </div>
            </div>
            
            {/* Live Clock */}
            <div className="text-center mb-8">
              <div className="inline-block p-1 bg-gradient-cyber rounded-full">
                <div className="bg-dark rounded-full px-8 py-6">
                  <div className="text-4xl md:text-5xl font-mono font-bold text-light mb-2">
                    {formatTime(currentTime)}
                  </div>
                  <div className="text-sm text-light/60">
                    Current time as love continues
                  </div>
                </div>
              </div>
            </div>
            
            {/* Day/Night Indicator */}
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-yellow-500" />
                <span className="text-light/60">Day</span>
              </div>
              <div className="h-1 w-24 bg-gradient-to-r from-yellow-500 via-purple-500 to-blue-500 rounded-full" />
              <div className="flex items-center gap-2">
                <Moon className="w-5 h-5 text-blue-400" />
                <span className="text-light/60">Night</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Journey Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gradient-to-br from-dark/80 to-dark-800/80 backdrop-blur-xl rounded-3xl p-8 border border-accent/30"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center">
                <Diamond className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-light">Our Love Journey</h3>
                <p className="text-light/60">Numbers tell our story</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className={`text-center p-4 rounded-2xl bg-${stat.color}/10 border border-${stat.color}/20`}
                >
                  <div className={`text-3xl font-bold text-${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-light/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark/50 border border-primary/20">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm text-light/60">
                  Every statistic grows with our love
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Final Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center mb-12"
        >
          <div className="max-w-3xl mx-auto">
            <div className="relative inline-block mb-6">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 blur-2xl rounded-full" />
              <h2 className="relative text-4xl md:text-5xl font-bold text-light">
                Forever isn't long enough with you
              </h2>
            </div>
            
            <p className="text-xl text-light/70 mb-8 leading-relaxed">
              This digital journey was created with every ounce of love in my heart. 
              Each line of code, every animation, and all these words carry the same message: 
              <span className="text-gradient-accent font-bold ml-2">I love you more than anything in this universe.</span>
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold">
                ❤️ Made with Infinite Love
              </div>
              <div className="px-6 py-3 rounded-full bg-dark-800 text-light/80 border border-primary/30">
                💫 For My One and Only
              </div>
              <div className="px-6 py-3 rounded-full bg-accent/10 text-accent border border-accent/30">
                🌟 Eternal Happiness Together
              </div>
            </div>
          </div>
        </motion.div>

        {/* Back to Top Button */}
        <AnimatePresence>
          {isVisible && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-gradient-cyber text-white shadow-neon hover:shadow-neon-secondary transition-all hover:scale-110"
              aria-label="Back to top"
            >
              <ArrowUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center pt-8 border-t border-primary/20"
        >
          <p className="text-light/50 text-sm">
            Created with ❤️ for the most amazing person in my life • {currentTime.getFullYear()} • 
            <span className="text-primary ml-2">Our Love Story Continues...</span>
          </p>
          
          {/* Secret Message */}
          <div className="mt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-800/50 border border-primary/10">
              <span className="text-xs text-light/30 font-mono">
                P.S. Refresh for more love surprises • Click hearts for extra magic
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Hearts */}
      <div className="absolute bottom-4 left-4 flex gap-2">
        {hearts.map((heart, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.5, rotate: 360 }}
            whileTap={{ scale: 0.8 }}
            className="text-2xl cursor-pointer"
            onClick={() => {
              // Create floating heart effect
              const floatingHeart = document.createElement('div')
              floatingHeart.className = 'fixed text-2xl text-secondary pointer-events-none'
              floatingHeart.innerHTML = heart
              floatingHeart.style.left = `${Math.random() * window.innerWidth}px`
              floatingHeart.style.top = `${window.innerHeight}px`
              document.body.appendChild(floatingHeart)

              // Animate and remove
              setTimeout(() => {
                floatingHeart.style.transition = 'all 2s ease-out'
                floatingHeart.style.transform = `translateY(-${window.innerHeight}px) rotate(${Math.random() * 360}deg)`
                floatingHeart.style.opacity = '0'
                
                setTimeout(() => {
                  document.body.removeChild(floatingHeart)
                }, 2000)
              }, 10)
            }}
          >
            {heart}
          </motion.button>
        ))}
      </div>
    </footer>
  )
}