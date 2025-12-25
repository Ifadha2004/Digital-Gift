'use client'

import { useState, useEffect } from 'react'

export default function PromiseCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    // Set your planned meeting date (example: 3 months from now)
    const meetingDate = new Date()
    meetingDate.setMonth(meetingDate.getMonth() + 3)

    const calculateTimeLeft = () => {
      const now = new Date()
      const difference = meetingDate.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-5xl font-bold text-center mb-16 text-gradient">
        Our Next Chapter
      </h2>
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-2xl mb-12 text-light/80">
          Counting down until we're together again...
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
              <div className="text-5xl font-bold text-primary mb-2">{value}</div>
              <div className="text-light/70 capitalize">{unit}</div>
            </div>
          ))}
        </div>

        <button className="bg-gradient-primary hover:opacity-90 text-white px-10 py-4 rounded-full text-xl font-semibold transition-all duration-300 transform hover:scale-105">
          💝 Our Promise: Soon we'll be together
        </button>
      </div>
    </div>
  )
}