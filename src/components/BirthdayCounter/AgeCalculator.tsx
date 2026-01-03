// src/components/BirthdayCounter/AgeCalculator.tsx
'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Calendar, Clock, Heart, Target, TrendingUp, Zap, Sparkles, PartyPopper, Crown, Gift, Star, Music } from 'lucide-react'

export default function AgeCalculator() {
  const [time, setTime] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0,
    totalHours: 0,
    totalMinutes: 0,
    totalSeconds: 0
  })

  const [isBirthday, setIsBirthday] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [celebrating, setCelebrating] = useState(false)

  useEffect(() => {
    const calculateAge = () => {
      const birthDate = new Date(1989, 0, 4) // January 4, 1989
      const now = new Date()
      
      // Check if today is birthday
      const isBirthdayToday = now.getDate() === birthDate.getDate() && 
                              now.getMonth() === birthDate.getMonth()
      setIsBirthday(isBirthdayToday)

      // Calculate total difference
      const totalDiff = now.getTime() - birthDate.getTime()
      const totalSeconds = Math.floor(totalDiff / 1000)
      const totalMinutes = Math.floor(totalSeconds / 60)
      const totalHours = Math.floor(totalMinutes / 60)
      const totalDays = Math.floor(totalHours / 24)

      // Calculate exact age
      let years = now.getFullYear() - birthDate.getFullYear()
      let months = now.getMonth() - birthDate.getMonth()
      let days = now.getDate() - birthDate.getDate()
      
      if (days < 0) {
        months--
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0)
        days += lastMonth.getDate()
      }
      
      if (months < 0) {
        years--
        months += 12
      }

      // Current time
      const hours = now.getHours()
      const minutes = now.getMinutes()
      const seconds = now.getSeconds()

      setTime({
        years,
        months,
        days,
        hours,
        minutes,
        seconds,
        totalDays,
        totalHours,
        totalMinutes,
        totalSeconds
      })
    }

    calculateAge()
    const interval = setInterval(calculateAge, 1000)

    // Set visible for animations
    setTimeout(() => {
      setIsVisible(true)
      if (isBirthday) {
        setCelebrating(true)
        // Stop confetti after 10 seconds
        setTimeout(() => setCelebrating(false), 10000)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [])

  // Animation variants
  const counterVariants = {
    hidden: { 
      scale: 0.8, 
      opacity: 0 
    },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        type: "spring" as const,
        stiffness: 100
      }
    })
  }

  // Confetti effect
  useEffect(() => {
    if (celebrating) {
      const confettiInterval = setInterval(() => {
        // Create confetti element
        const confetti = document.createElement('div')
        confetti.className = 'fixed text-2xl pointer-events-none z-50'
        confetti.innerHTML = ['🎉', '🎊', '✨', '🎈', '🥳', '🎂', '💝', '🎁'][Math.floor(Math.random() * 8)]
        confetti.style.left = `${Math.random() * 100}vw`
        confetti.style.top = '100vh'
        confetti.style.fontSize = `${Math.random() * 20 + 20}px`
        confetti.style.opacity = `${Math.random() * 0.7 + 0.3}`
        document.body.appendChild(confetti)

        // Animate confetti
        setTimeout(() => {
          confetti.style.transition = 'all 3s ease-out'
          confetti.style.transform = `translateY(-${Math.random() * 100 + 100}vh) translateX(${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg)`
          confetti.style.opacity = '0'
          
          // Remove after animation
          setTimeout(() => {
            document.body.removeChild(confetti)
          }, 3000)
        }, 10)
      }, 100)

      return () => clearInterval(confettiInterval)
    }
  }, [celebrating])

  return (
    <section id="birthday-counter" className="py-24 bg-gradient-to-b from-dark-900 to-dark relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" />
        
        {/* Floating birthday elements */}
        {isBirthday && (
          <>
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-20 left-10 text-6xl text-primary/30"
            >
              🎂
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0], rotate: [0, -10, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-40 right-20 text-5xl text-secondary/30"
            >
              🎉
            </motion.div>
            <motion.div
              animate={{ y: [0, -30, 0], x: [0, 10, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-1/3 right-1/4 text-4xl text-accent/30"
            >
              ✨
            </motion.div>
          </>
        )}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Birthday Banner */}
        {isBirthday && (
          <motion.div
            initial={{ scale: 0, y: -100 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-r from-primary via-secondary to-accent p-1 rounded-3xl animate-pulse">
              <div className="bg-dark-900/90 backdrop-blur-xl rounded-3xl p-8 text-center">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                  <div className="text-6xl">🎂🎉✨</div>
                  <div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                      IT&apos;S YOUR DAY, HABIBIIII! 🥳
                    </h2>
                    <p className="text-xl text-light/80">
                      The most special day of the year is finally here!
                    </p>
                  </div>
                  <div className="text-6xl">✨🎉🎂</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Main Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            {isBirthday ? (
              <>
                <PartyPopper className="w-8 h-8 text-primary animate-pulse" />
                <span className="text-primary font-semibold tracking-widest text-lg uppercase bg-gradient-to-r from-primary/20 to-secondary/20 px-6 py-2 rounded-full">
                  BIRTHDAY CELEBRATION!
                </span>
                <Sparkles className="w-8 h-8 text-secondary animate-spin-slow" />
              </>
            ) : (
              <>
                <Calendar className="w-8 h-8 text-primary" />
                <span className="text-primary font-semibold tracking-widest text-sm uppercase">Special Count</span>
                <Heart className="w-8 h-8 text-accent" />
              </>
            )}
          </div>
          
          <h2 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-gradient block">Celebrating</span>
            <span className="text-gradient-accent block">You</span>
          </h2>
          
          <p className="text-2xl text-light/80 max-w-3xl mx-auto italic font-serif">
            {isBirthday 
              ? "Today the world pauses to celebrate the most incredible person in existence!"
              : "Every moment of your beautiful existence, celebrated and cherished"}
          </p>
        </motion.div>

        {/* Main counter */}
        <div className="max-w-6xl mx-auto">
          {/* Big Birthday Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-dark/80 to-dark-800/90 backdrop-blur-xl rounded-3xl p-8 border border-primary/30 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-left">
                  <div className="flex items-center gap-4 mb-4">
                    <Crown className="w-10 h-10 text-accent" />
                    <div>
                      <h3 className="text-3xl font-bold text-light mb-2">
                        {isBirthday 
                          ? "Happy Birthday, My Love! 🎉👑"
                          : `Born on ${new Date(1989, 0, 4).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}`
                        }
                      </h3>
                      <p className="text-light/70">
                        {isBirthday
                          ? "Today is all about YOU, habibi! The universe aligns to celebrate your light!"
                          : `Making the world brighter for ${time.years} amazing years and counting!`
                        }
                      </p>
                    </div>
                  </div>
                  
                  {isBirthday && (
                    <div className="mt-6 p-4 rounded-2xl bg-secondary/10 border border-secondary/20">
                      <div className="flex items-center gap-3">
                        <Music className="w-6 h-6 text-secondary" />
                        <p className="text-light/80 italic">
                          &ldquo;Habibi, today is your day to shine! You deserve all the love, joy, and happiness in the world!&rdquo;
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="relative">
                  <div className={`bg-gradient-to-br ${isBirthday ? 'from-primary via-secondary to-accent' : 'from-primary to-secondary'} rounded-2xl p-6 min-w-[120px] text-center`}>
                    <div className="text-6xl md:text-7xl font-bold text-white">
                      {time.years}
                    </div>
                    <div className="text-white/90 text-sm uppercase tracking-wider mt-2">
                      {isBirthday ? 'AMAZING YEARS!' : 'Years Young'}
                    </div>
                  </div>
                  
                  {isBirthday && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-4 -right-4"
                    >
                      <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Real-time counters */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
            {[
              { 
                label: 'Years', 
                value: time.years, 
                icon: isBirthday ? <Crown /> : <Calendar />, 
                color: 'primary',
                birthdayMessage: 'Years of amazing you!'
              },
              { 
                label: 'Months', 
                value: time.months, 
                icon: <TrendingUp />, 
                color: 'secondary',
                birthdayMessage: 'Months closer to us!'
              },
              { 
                label: 'Days', 
                value: time.days, 
                icon: <Calendar />, 
                color: 'accent',
                birthdayMessage: 'Days brighter with you!'
              },
              { 
                label: 'Hours', 
                value: time.hours, 
                icon: <Clock />, 
                color: 'primary',
                birthdayMessage: 'Hours of celebration!'
              },
              { 
                label: 'Minutes', 
                value: time.minutes, 
                icon: <Zap />, 
                color: 'secondary',
                birthdayMessage: 'Minutes of pure joy!'
              },
              { 
                label: 'Seconds', 
                value: time.seconds, 
                icon: <Target />, 
                color: 'accent',
                birthdayMessage: 'Seconds of happiness!'
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                custom={index}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={counterVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center"
              >
                <div className={`bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 border ${isBirthday ? `border-${item.color} shadow-neon` : `border-${item.color}/20`} hover:border-${item.color}/40 transition-all duration-300`}>
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-${item.color}/20 mb-4 ${isBirthday ? 'animate-pulse-soft' : ''}`}>
                    <div className={`text-${item.color}`}>
                      {item.icon}
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-light mb-2">
                    {item.value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-light/60 text-sm uppercase tracking-wider">
                    {isBirthday ? item.birthdayMessage : item.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total counts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <div className="bg-dark-800/80 backdrop-blur-sm rounded-3xl p-8 border border-dark-700">
              <h3 className="text-2xl font-bold text-light mb-6 text-center flex items-center justify-center gap-3">
                <Gift className="w-6 h-6 text-primary" />
                {isBirthday ? 'Your Life in Numbers 🎁' : 'In Total Numbers'}
                <Gift className="w-6 h-6 text-secondary" />
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { 
                    label: 'Total Days', 
                    value: time.totalDays.toLocaleString(), 
                    unit: 'days', 
                    color: 'primary',
                    icon: '📅'
                  },
                  { 
                    label: 'Total Hours', 
                    value: time.totalHours.toLocaleString(), 
                    unit: 'hours', 
                    color: 'secondary',
                    icon: '⏰'
                  },
                  { 
                    label: 'Total Minutes', 
                    value: time.totalMinutes.toLocaleString(), 
                    unit: 'minutes', 
                    color: 'accent',
                    icon: '⚡'
                  },
                  { 
                    label: 'Total Seconds', 
                    value: time.totalSeconds.toLocaleString(), 
                    unit: 'seconds', 
                    color: 'primary',
                    icon: '🎯'
                  },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className={`text-3xl md:text-4xl font-bold text-${item.color} mb-2`}>
                      {item.value}
                    </div>
                    <div className="text-light/60">
                      {isBirthday ? `${item.value} ${item.unit} of awesome!` : item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Love message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <div className="inline-block p-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl">
              <div className="bg-dark-900/90 backdrop-blur-xl rounded-2xl p-8">
                <div className="flex items-center justify-center gap-4 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={isBirthday ? {
                        scale: [1, 1.5, 1],
                        rotate: [0, 360, 0]
                      } : {
                        scale: [1, 1.2, 1]
                      }}
                      transition={{
                        duration: isBirthday ? 1 : 2,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    >
                      <Heart className="w-8 h-8 text-primary fill-primary" />
                    </motion.div>
                  ))}
                </div>
                
                <p className="text-2xl text-light/90 italic mb-6 leading-relaxed">
                  {isBirthday
                    ? "Habibi, on your special day, remember how incredibly loved you are. You light up every moment, you bring joy to every heart, and you make this world a better place just by being in it. Today and every day, my love for you grows stronger. Happy Birthday, my everything! 🥳❤️"
                    : "Every second of your existence has been a gift to this world, and every moment with you is precious to me. The days are counting until we're together again, and my heart beats in sync with every passing moment."
                  }
                </p>
                
                <div className="flex items-center justify-center gap-3 text-light/60">
                  <Sparkles className="w-5 h-5" />
                  <span>
                    {isBirthday 
                      ? "— Celebrating YOU today and always! 🎂✨" 
                      : "— Counting the moments until we're together again"
                    }
                  </span>
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Birthday Celebration Button */}
        {isBirthday && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-12 text-center"
          >
            <button
              onClick={() => setCelebrating(!celebrating)}
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl font-bold text-lg shadow-neon hover:shadow-neon-secondary transition-all animate-pulse"
            >
              {celebrating ? '🎉 CELEBRATING! 🎉' : '🎂 START BIRTHDAY PARTY! 🎂'}
            </button>
            <p className="text-light/60 mt-4 text-sm">
              Click for surprise confetti! ✨
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}