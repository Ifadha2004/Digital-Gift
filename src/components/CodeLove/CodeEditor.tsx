'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Code2, Play, Copy, Check, Zap } from 'lucide-react'

// Our love code snippets
const codeSnippets = [
  {
    id: 1,
    title: 'How I Met You',
    language: 'javascript',
    code: `function howIMetYou() {
  const fate = Math.random();
  if (fate < 0.0001) {
    return "You";
  }
}

// Spoiler: It always returns "You" ❤️`,
    description: 'The probability was infinitely small, but you were always the outcome.'
  },
  {
    id: 2,
    title: 'Our Connection',
    language: 'typescript',
    code: `interface OurLove {
  infinite: true;
  growing: true;
  unconditional: true;
  distanceProof: true;
}

const ourStory: OurLove = {
  infinite: true,      // Forever and always
  growing: true,       // Stronger every day
  unconditional: true, // No matter what
  distanceProof: true  // Miles mean nothing
};`,
    description: 'Type-safe love that only grows stronger.'
  },
  {
    id: 3,
    title: 'Love Algorithm',
    language: 'python',
    code: `def calculate_love():
    heart = initialize_heart()
    soul = find_soulmate()
    
    while heart.beats():
        if soul.near():
            return infinite_bliss()
        else:
            love_grow = distance *思念  #思念 (missing)
            heart.beat(louder=True)
    
    return "Forever Yours"`,
    description: 'An algorithm that runs in an infinite loop of love.'
  },
  {
    id: 4,
    title: 'Promise Component',
    language: 'jsx',
    code: `const OurFuture = () => {
  const [years, setYears] = useState(1);
  const [memories, setMemories] = useState([]);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setYears(prev => prev + 1);
      setMemories(prev => [...prev, 'New Beautiful Memory']);
    }, 365 * 24 * 60 * 60 * 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="infinite-love">
      <h1>Years Together: {years}</h1>
      <p>Memories: {memories.length}</p>
      <Heart fill="red" />
    </div>
  );
};`,
    description: 'A React component that grows with our love.'
  }
]

export default function CodeEditor() {
  const [activeSnippet, setActiveSnippet] = useState(0)
  const [copied, setCopied] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeSnippet].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleRun = () => {
    setIsRunning(true)
    // Simulate code execution
    setTimeout(() => setIsRunning(false), 1500)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    setCursorPosition({ x: e.clientX, y: e.clientY })
  }

  return (
    <section id="code-love" className="py-24 bg-dark-900 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0A0A0F_1px,transparent_1px),linear-gradient(#0A0A0F_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>
      
      {/* Floating code elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xs font-mono text-primary/20 animate-float-medium"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
          >
            {['<3', '() => {}', 'const love = true', 'import { you }', 'export default love'][i % 5]}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <Code2 className="w-8 h-8 text-primary" />
            <span className="text-primary font-semibold tracking-widest text-sm uppercase">Developer&apos;s Love</span>
            <Zap className="w-8 h-8 text-accent" />
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Our Secret</span>
            <br />
            <span className="text-light">Language</span>
          </h2>
          
          <p className="text-xl text-light/70 max-w-2xl mx-auto">
            Love expressed in the language we both understand best — code
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Snippet selector */}
            <div className="lg:col-span-1">
              <div className="bg-dark-800 rounded-2xl p-6 border border-dark-700">
                <h3 className="text-xl font-bold text-light mb-6 flex items-center gap-2">
                  <Code2 className="w-5 h-5" />
                  Love Code Snippets
                </h3>
                
                <div className="space-y-3">
                  {codeSnippets.map((snippet, index) => (
                    <motion.button
                      key={snippet.id}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveSnippet(index)}
                      className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                        activeSnippet === index
                          ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30'
                          : 'bg-dark-700 hover:bg-dark-600 border border-dark-600'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-light">
                          {snippet.title}
                        </span>
                        <span className="text-xs px-2 py-1 rounded-full bg-dark-600 text-light/60">
                          {snippet.language}
                        </span>
                      </div>
                      <p className="text-sm text-light/60">
                        {snippet.description}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </div>
              
              {/* Stats */}
              <div className="mt-8 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">4</div>
                    <div className="text-sm text-light/60">Love Functions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary">∞</div>
                    <div className="text-sm text-light/60">Possibilities</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Code editor */}
            <div className="lg:col-span-2" onMouseMove={handleMouseMove}>
              <motion.div
                whileHover={{ scale: 1.005 }}
                className="relative group"
              >
                {/* Glitch effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Editor header */}
                <div className="bg-dark-800 rounded-t-2xl p-4 border-b border-dark-700 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-sm font-mono text-light/60 ml-2">
                      love.{codeSnippets[activeSnippet].language}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleRun}
                      disabled={isRunning}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg text-sm font-semibold disabled:opacity-50"
                    >
                      <Play className="w-4 h-4" />
                      {isRunning ? 'Running...' : 'Run Love'}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleCopy}
                      className="flex items-center gap-2 px-4 py-2 bg-dark-700 hover:bg-dark-600 text-light rounded-lg text-sm font-semibold"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </motion.button>
                  </div>
                </div>

                {/* Code display */}
                <div className="bg-dark-900 rounded-b-2xl p-6 font-mono text-sm border border-dark-700 border-t-0 min-h-[400px]">
                  <pre className="text-light/90 overflow-x-auto">
                    <code>
                      {codeSnippets[activeSnippet].code.split('\n').map((line, index) => (
                        <div key={index} className="flex hover:bg-white/5 transition-colors">
                          <span className="text-light/40 w-8 text-right pr-4 select-none">
                            {index + 1}
                          </span>
                          <span className="flex-1">
                            {line.split('').map((char, charIndex) => (
                              <span
                                key={charIndex}
                                className="hover:text-primary transition-colors"
                                style={{
                                  animationDelay: `${charIndex * 0.05}s`,
                                }}
                              >
                                {char}
                              </span>
                            ))}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                  
                  {/* Interactive cursor */}
                  <motion.div
                    className="absolute w-2 h-6 bg-primary pointer-events-none"
                    style={{
                      left: cursorPosition.x,
                      top: cursorPosition.y,
                      translateX: -10,
                      translateY: -10,
                    }}
                    animate={{
                      opacity: [1, 0.5, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                    }}
                  />
                </div>

                {/* Terminal output */}
                <div className="mt-4 bg-black/50 rounded-xl p-4 border border-dark-700">
                  <div className="text-xs text-light/40 font-mono mb-2">// Output</div>
                  <div className="font-mono text-green-400">
                    $ node love.js
                    <br />
                    ❤️  Love initialized successfully
                    <br />
                    🔄  Growing infinitely...
                    <br />
                    ✅  Distance: Irrelevant
                    <br />
                    🎯  Target: You (always)
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}