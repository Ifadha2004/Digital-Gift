'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Calendar, Clock, Heart, Target, TrendingUp, Zap } from 'lucide-react'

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

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const calculateAge = () => {
      const birthDate = new Date(1989, 0, 4) // January 4, 1989
      const now = new Date()
      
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
    setTimeout(() => setIsVisible(true), 100)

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
        type: "spring" as const,  // Add 'as const' to make it literal type
        stiffness: 100
      }
    })
  }

  return (
    <section id="birthday-counter" className="py-24 bg-gradient-to-b from-dark-900 to-dark relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <Calendar className="w-8 h-8 text-primary" />
            <span className="text-primary font-semibold tracking-widest text-sm uppercase">Special Count</span>
            <Heart className="w-8 h-8 text-accent" />
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Every Moment</span>
            <br />
            <span className="text-light">Counts</span>
          </h2>
          
          <p className="text-xl text-light/70 max-w-2xl mx-auto">
            Celebrating the incredible journey of your life, second by precious second
          </p>
        </motion.div>

        {/* Main counter */}
        <div className="max-w-6xl mx-auto">
          {/* Birthday message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 border border-primary/20">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-left">
                  <h3 className="text-3xl font-bold text-light mb-3">
                    Happy Birthday! 🎉
                  </h3>
                  <p className="text-light/70">
                    Born on <span className="text-primary font-semibold">January 4, 1989</span>
                    <br />
                    Making the world brighter for <span className="text-accent font-semibold">{time.years}</span> amazing years
                  </p>
                </div>
                <div className="bg-dark-800 rounded-2xl p-4">
                  <div className="text-5xl font-bold text-gradient">
                    {time.years}
                  </div>
                  <div className="text-light/60 text-sm">Years Young</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Real-time counters */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
            {[
              { label: 'Years', value: time.years, icon: <Calendar />, color: 'primary' },
              { label: 'Months', value: time.months, icon: <TrendingUp />, color: 'secondary' },
              { label: 'Days', value: time.days, icon: <Calendar />, color: 'accent' },
              { label: 'Hours', value: time.hours, icon: <Clock />, color: 'primary' },
              { label: 'Minutes', value: time.minutes, icon: <Zap />, color: 'secondary' },
              { label: 'Seconds', value: time.seconds, icon: <Target />, color: 'accent' },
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
                <div className={`bg-dark-800 rounded-2xl p-6 border border-${item.color}/20 hover:border-${item.color}/40 transition-all duration-300`}>
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-${item.color}/20 mb-4`}>
                    <div className={`text-${item.color}`}>
                      {item.icon}
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-light mb-2">
                    {item.value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-light/60 text-sm uppercase tracking-wider">
                    {item.label}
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
            <div className="bg-dark-800 rounded-3xl p-8 border border-dark-700">
              <h3 className="text-2xl font-bold text-light mb-6 text-center">
                In Total Numbers
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Days', value: time.totalDays.toLocaleString(), unit: 'days', color: 'primary' },
                  { label: 'Total Hours', value: time.totalHours.toLocaleString(), unit: 'hours', color: 'secondary' },
                  { label: 'Total Minutes', value: time.totalMinutes.toLocaleString(), unit: 'minutes', color: 'accent' },
                  { label: 'Total Seconds', value: time.totalSeconds.toLocaleString(), unit: 'seconds', color: 'primary' },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className={`text-3xl md:text-4xl font-bold text-${item.color} mb-2`}>
                      {item.value}
                    </div>
                    <div className="text-light/60">
                      {item.label}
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
              <div className="bg-dark-900 rounded-2xl p-8">
                <div className="flex items-center justify-center gap-4 mb-6">
                  {[...Array(3)].map((_, i) => (
                    <Heart
                      key={i}
                      className="w-8 h-8 text-primary fill-primary animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
                <p className="text-2xl text-light/90 italic mb-6">
                  &ldquo;Every second of your existence has been a gift to this world, 
                  and every moment with you is precious to me.&rdquo;
                </p>
                <div className="text-light/60">
                  — Counting the moments until we&apos;re together again
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating particles */}
        <div className="absolute bottom-10 left-10 animate-float-slow">
          <div className="text-3xl text-primary/20">🎂</div>
        </div>
        <div className="absolute top-20 right-20 animate-float-medium">
          <div className="text-4xl text-secondary/20">⏳</div>
        </div>
        <div className="absolute top-1/2 left-1/4 animate-float-fast">
          <div className="text-2xl text-accent/20">✨</div>
        </div>
      </div>
    </section>
  )
}