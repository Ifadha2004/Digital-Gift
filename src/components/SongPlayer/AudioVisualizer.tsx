'use client'

import { useState } from 'react'

export default function AudioVisualizer() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-5xl font-bold text-center mb-16 text-gradient">
        A Song For You
      </h2>
      <div className="max-w-2xl mx-auto bg-dark-900 rounded-2xl p-8 border border-dark-700">
        <div className="text-center mb-8">
          <div className="w-full h-32 bg-dark-800 rounded-lg mb-6 flex items-end justify-center p-4">
            {/* Audio visualization bars */}
            {[20, 40, 60, 80, 100, 80, 60, 40, 20].map((height, index) => (
              <div
                key={index}
                className="w-2 bg-primary mx-1 rounded-t-lg animate-pulse"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-primary hover:bg-primary/80 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            {isPlaying ? '⏸️ Pause' : '▶️ Play My Song'}
          </button>
          
          <p className="mt-4 text-light/60">
            Your special song will play here...
          </p>
        </div>
      </div>
    </div>
  )
}