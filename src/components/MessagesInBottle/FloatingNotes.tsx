'use client'

import { useState } from 'react'

const notes = [
  "You make my heart skip a beat",
  "Every day with you is special",
  "Can't wait to see you again",
  "You're my favorite thought",
  "Distance means so little when someone means so much"
]

export default function FloatingNotes() {
  const [revealedNotes, setRevealedNotes] = useState<string[]>([])

  const revealNote = (note: string) => {
    if (!revealedNotes.includes(note)) {
      setRevealedNotes([...revealedNotes, note])
    }
  }

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-5xl font-bold text-center mb-16 text-gradient">
        Messages in a Bottle
      </h2>
      <div className="relative h-96">
        {notes.map((note, index) => (
          <button
            key={index}
            onClick={() => revealNote(note)}
            className="absolute animate-float bg-primary/20 hover:bg-primary/30 border border-primary/30 rounded-2xl p-4 backdrop-blur-sm transition-all duration-300 hover:scale-110"
            style={{
              left: `${20 + index * 15}%`,
              top: `${30 + (index * 10)}%`,
              animationDelay: `${index * 0.5}s`
            }}
          >
            <div className="text-2xl">💌</div>
          </button>
        ))}
      </div>
      <div className="mt-12 text-center">
        <p className="text-xl text-light/70 mb-4">Click on the floating notes...</p>
        {revealedNotes.length > 0 && (
          <div className="max-w-2xl mx-auto bg-dark-800 rounded-2xl p-6">
            {revealedNotes.map((note, idx) => (
              <div key={idx} className="text-lg text-light/90 mb-2">✨ {note}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}