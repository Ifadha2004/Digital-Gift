'use client'

import { useEffect } from 'react'

export default function MicroInteractions() {
  useEffect(() => {
    // Add click sound effect
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      
      // Only play sound for interactive elements
      if (target.hasAttribute('data-sound') || 
          target.closest('[data-sound]') ||
          ['BUTTON', 'A'].includes(target.tagName)) {
        
        // Create audio context for subtle click sound
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()
        
        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)
        
        oscillator.frequency.value = 800
        gainNode.gain.value = 0.1
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1)
        
        oscillator.start()
        oscillator.stop(audioContext.currentTime + 0.1)
      }
    }

    // Add hover effect for interactive elements
    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.hasAttribute('data-hover-effect')) {
        target.style.transform = 'scale(1.05)'
        target.style.transition = 'transform 0.2s ease'
      }
    }

    const handleHoverEnd = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.hasAttribute('data-hover-effect')) {
        target.style.transform = 'scale(1)'
      }
    }

    // Add scroll progress indicator
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = (winScroll / height) * 100
      
      let progressBar = document.getElementById('scroll-progress')
      if (!progressBar) {
        progressBar = document.createElement('div')
        progressBar.id = 'scroll-progress'
        progressBar.style.position = 'fixed'
        progressBar.style.top = '0'
        progressBar.style.left = '0'
        progressBar.style.height = '3px'
        progressBar.style.background = 'linear-gradient(90deg, #FF6B8B, #6B48FF)'
        progressBar.style.width = '0%'
        progressBar.style.zIndex = '9999'
        progressBar.style.transition = 'width 0.1s ease'
        document.body.appendChild(progressBar)
      }
      
      progressBar.style.width = scrolled + '%'
    }

    // Event listeners
    document.addEventListener('click', handleClick)
    document.addEventListener('mouseover', handleHover)
    document.addEventListener('mouseout', handleHoverEnd)
    window.addEventListener('scroll', handleScroll)

    // Add console welcome message
    console.log('%c🎁 For My Love - A Special Birthday Journey', 
      'color: #FF6B8B; font-size: 18px; font-weight: bold;')
    console.log('%c❤️ Coded with love for the most amazing person', 
      'color: #00D4AA; font-size: 14px;')
    console.log('%c🎯 Find the hidden Easter eggs!', 
      'color: #6B48FF; font-size: 12px;')

    // Cleanup
    return () => {
      document.removeEventListener('click', handleClick)
      document.removeEventListener('mouseover', handleHover)
      document.removeEventListener('mouseout', handleHoverEnd)
      window.removeEventListener('scroll', handleScroll)
      const progressBar = document.getElementById('scroll-progress')
      if (progressBar) {
        document.body.removeChild(progressBar)
      }
    }
  }, [])

  return null
}