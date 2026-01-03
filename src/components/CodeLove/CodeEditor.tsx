// src/components/CodeLove/CodeEditor.tsx
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { Code2, Play, Copy, Check, Zap, Terminal, Cpu, Heart, Sparkles } from 'lucide-react'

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
    description: 'The probability was infinitely small, but you were always the outcome.',
    output: `> Running howIMetYou()...
🎲 Checking fate probability... 0.0001%
✨ Destiny aligned perfectly!
💫 Result: "You" (always and forever)
✅ Function completed with infinite love!`
  },
  {
    id: 2,
    title: 'Our Connection',
    language: 'typescript',
    code: `interface OurLove {
  infinite: boolean;
  growing: boolean;
  unconditional: boolean;
  distanceProof: boolean;
}

const ourStory: OurLove = {
  infinite: true,      // Forever and always
  growing: true,       // Stronger every day
  unconditional: true, // No matter what
  distanceProof: true  // Miles mean nothing
};

export default ourStory;`,
    description: 'Type-safe love that only grows stronger.',
    output: `> Type checking our love story...
✅ Interface validation passed!
💖 All properties set to: true
🌌 Distance proof verified!
📊 Love metrics: infinite ✓ growing ✓ unconditional ✓
🎯 TypeScript says: "Perfect match!"`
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
            love_growth = distance *思念  #思念 (missing)
            heart.beat(louder=True)
    
    return "Forever Yours"

# Main execution
result = calculate_love()
print(f"Love Result: {result}")`,
    description: 'An algorithm that runs in an infinite loop of love.',
    output: `> Running love algorithm...
❤️ Initializing heart... done!
🔍 Finding soulmate... found!
🔄 Entering infinite loop...
📈 Love growth: exponential
💓 Heart beat: increasing
✨ Result: Forever Yours
🎉 Algorithm completed successfully!`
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
      <Heart fill="red" size={32} />
    </div>
  );
};

// Render our future
ReactDOM.render(<OurFuture />, document.getElementById('root'));`,
    description: 'A React component that grows with our love.',
    output: `> Rendering OurFuture component...
⚛️ React is mounting our love...
📅 Years counter: initialized
📸 Memories array: created
💝 Heart component: rendered
⏳ Timer started: growing every year
🎬 Component mounted successfully!
❤️ Love is now rendering in real-time!`
  }
]

export default function CodeEditor() {
  const [activeSnippet, setActiveSnippet] = useState(0)
  const [copied, setCopied] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [output, setOutput] = useState('Click "Run Love" to see the output...')
  const [showTerminal, setShowTerminal] = useState(true)
  const [terminalLines, setTerminalLines] = useState<string[]>([])
  const terminalEndRef = useRef<HTMLDivElement>(null)

  // Initialize with first snippet's output
  useEffect(() => {
    setTerminalLines([
      '> Terminal initialized...',
      '❤️ Welcome to Love Code Editor',
      '💻 Ready to run love programs...',
      '✨ Click on any snippet to explore'
    ])
  }, [])

  // Scroll to bottom of terminal when new lines are added
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [terminalLines])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippets[activeSnippet].code)
      setCopied(true)
      
      // Add to terminal
      addTerminalLine('📋 Code copied to clipboard!')
      
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
      addTerminalLine('❌ Failed to copy code')
    }
  }

  const simulateTyping = async (text: string, delay: number = 30) => {
    return new Promise<void>((resolve) => {
      let currentText = ''
      let index = 0
      
      const typeNextChar = () => {
        if (index < text.length) {
          currentText += text.charAt(index)
          setOutput(currentText)
          index++
          setTimeout(typeNextChar, delay)
        } else {
          resolve()
        }
      }
      
      typeNextChar()
    })
  }

  const handleRun = async () => {
    if (isRunning) return
    
    setIsRunning(true)
    setOutput('')
    addTerminalLine(`> Running: ${codeSnippets[activeSnippet].title}...`)
    
    // Clear terminal and add new run header
    const newLines = [
      '========================================',
      `🚀 Running: ${codeSnippets[activeSnippet].title}`,
      `📁 File: love.${codeSnippets[activeSnippet].language}`,
      '========================================'
    ]
    setTerminalLines(prev => [...prev, ...newLines])
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Simulate compiling
    addTerminalLine('⚙️ Compiling love code...')
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // Add processing steps
    const steps = [
      '🔍 Analyzing emotions...',
      '💖 Checking heart compatibility...',
      '✨ Calculating love intensity...',
      '🌟 Connecting souls...'
    ]
    
    for (const step of steps) {
      addTerminalLine(step)
      await new Promise(resolve => setTimeout(resolve, 400))
    }
    
    // Add the actual output
    addTerminalLine('📊 Output:')
    const outputLines = codeSnippets[activeSnippet].output.split('\n')
    for (const line of outputLines) {
      addTerminalLine(`  ${line}`)
      await new Promise(resolve => setTimeout(resolve, 200))
    }
    
    // Success message
    addTerminalLine('✅ Program completed successfully!')
    addTerminalLine('❤️ Love executed perfectly!')
    addTerminalLine('')
    
    setIsRunning(false)
  }

  const addTerminalLine = (line: string) => {
    setTerminalLines(prev => [...prev, line])
  }

  const clearTerminal = () => {
    setTerminalLines([
      '> Terminal cleared',
      '💫 Ready for new love programs...',
      '✨ Click "Run Love" to execute'
    ])
  }

  const handleSnippetChange = (index: number) => {
    setActiveSnippet(index)
    addTerminalLine(`📄 Switched to: ${codeSnippets[index].title}`)
  }

  return (
    <section id="code-love" className="py-24 bg-dark-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,245,255,0.05)_1px,transparent_1px),linear-gradient(rgba(0,245,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        {/* Floating binary code */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-primary/20"
            initial={{ y: 100, x: Math.random() * 100 }}
            animate={{
              y: -100,
              x: Math.random() * 100,
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 12 + 10}px`,
            }}
          >
            {Math.random() > 0.5 ? '1' : '0'}
          </motion.div>
        ))}
      </div>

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
            <Cpu className="w-8 h-8 text-primary animate-pulse-soft" />
            <span className="text-primary font-semibold tracking-widest text-lg uppercase bg-gradient-to-r from-primary/20 to-secondary/20 px-6 py-2 rounded-full">
              Coded With Love
            </span>
            <Heart className="w-8 h-8 text-secondary fill-secondary/20" />
          </div>
          
          <h2 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-gradient block">Our Love</span>
            <span className="text-gradient-accent block">In Code</span>
          </h2>
          
          <p className="text-2xl text-light/80 max-w-3xl mx-auto italic font-serif">
            Where algorithms meet emotions, and every function returns love
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Snippet Selector */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Snippet Selector */}
              <div className="bg-gradient-to-br from-dark/80 to-dark-800/90 backdrop-blur-xl rounded-3xl p-6 border border-primary/30 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <Code2 className="w-7 h-7 text-primary" />
                  <h3 className="text-2xl font-bold text-light">Love Programs</h3>
                  <div className="ml-auto px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
                    <span className="text-primary text-sm font-mono">{codeSnippets.length} files</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {codeSnippets.map((snippet, index) => (
                    <motion.button
                      key={snippet.id}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSnippetChange(index)}
                      className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                        activeSnippet === index
                          ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 shadow-neon'
                          : 'bg-dark-700/50 hover:bg-dark-600/50 border border-dark-600'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-light flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-accent" />
                          {snippet.title}
                        </span>
                        <span className="text-xs px-3 py-1 rounded-full bg-dark-800 text-light/60 font-mono">
                          .{snippet.language}
                        </span>
                      </div>
                      <p className="text-sm text-light/60 line-clamp-2">
                        {snippet.description}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-4 text-center border border-primary/20">
                  <div className="text-2xl font-bold text-primary">{codeSnippets.length}</div>
                  <div className="text-sm text-light/60 mt-1">Love Functions</div>
                </div>
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-4 text-center border border-secondary/20">
                  <div className="text-2xl font-bold text-secondary">∞</div>
                  <div className="text-sm text-light/60 mt-1">Possibilities</div>
                </div>
              </div>
            </motion.div>

            {/* Right Columns - Code Editor & Terminal */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Code Editor */}
              <div className="bg-gradient-to-br from-dark/80 to-dark-800/90 backdrop-blur-xl rounded-3xl border border-primary/30 shadow-2xl overflow-hidden">
                {/* Editor Header */}
                <div className="bg-dark-800 px-6 py-4 border-b border-primary/20 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="font-mono">
                      <span className="text-light/60">love.</span>
                      <span className="text-primary">{codeSnippets[activeSnippet].language}</span>
                      <span className="text-light/40 ml-2">•</span>
                      <span className="text-light ml-2">{codeSnippets[activeSnippet].title}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCopy}
                      className="flex items-center gap-2 px-4 py-2 bg-dark-700 hover:bg-dark-600 text-light rounded-lg font-semibold transition-all"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-green-500" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy Code
                        </>
                      )}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleRun}
                      disabled={isRunning}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isRunning ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Running...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          Run Love
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* Code Display */}
                <div className="p-6 font-mono text-sm bg-dark-900/50">
                  <pre className="text-light/90 overflow-x-auto">
                    <code>
                      {codeSnippets[activeSnippet].code.split('\n').map((line, index) => (
                        <div key={index} className="flex hover:bg-white/5 transition-colors group">
                          <span className="text-light/30 w-10 text-right pr-4 select-none group-hover:text-light/50">
                            {index + 1}
                          </span>
                          <span className="flex-1">
                            {line.split('').map((char, charIndex) => (
                              <span
                                key={charIndex}
                                className={`transition-colors duration-100 ${
                                  /[{}()<>[\]]/.test(char)
                                    ? 'text-primary'
                                    : /["']/.test(char)
                                    ? 'text-accent'
                                    : /\/\/|\/\*|\*\/|#/.test(char)
                                    ? 'text-light/40'
                                    : /[0-9]/.test(char)
                                    ? 'text-secondary'
                                    : 'text-light/90'
                                }`}
                                style={{
                                  animationDelay: `${charIndex * 0.02}s`,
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
                </div>
              </div>

              {/* Terminal Output */}
              <div className="bg-gradient-to-br from-dark/80 to-dark-800/90 backdrop-blur-xl rounded-3xl border border-accent/30 shadow-2xl overflow-hidden">
                {/* Terminal Header */}
                <div className="bg-dark-800 px-6 py-4 border-b border-accent/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Terminal className="w-5 h-5 text-accent" />
                    <span className="font-semibold text-light">Love Terminal</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs text-light/60 font-mono">● LIVE</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowTerminal(!showTerminal)}
                      className="p-2 hover:bg-dark-700 rounded-lg transition-colors"
                      title={showTerminal ? 'Hide terminal' : 'Show terminal'}
                    >
                      <Terminal className="w-4 h-4 text-light/60" />
                    </button>
                    <button
                      onClick={clearTerminal}
                      className="p-2 hover:bg-dark-700 rounded-lg transition-colors text-light/60 hover:text-light"
                      title="Clear terminal"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {/* Terminal Content */}
                <AnimatePresence>
                  {showTerminal && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-black/30 font-mono text-sm"
                    >
                      <div className="h-64 overflow-y-auto">
                        {terminalLines.map((line, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.01 }}
                            className={`mb-1 ${
                              line.startsWith('>') 
                                ? 'text-primary' 
                                : line.startsWith('✅') || line.startsWith('✨') 
                                ? 'text-green-400'
                                : line.startsWith('❌') 
                                ? 'text-red-400'
                                : line.startsWith('⚠️') 
                                ? 'text-yellow-400'
                                : 'text-light/70'
                            }`}
                          >
                            <span className="select-none">$ </span>
                            {line}
                          </motion.div>
                        ))}
                        {/* Typing cursor */}
                        {isRunning && (
                          <div className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse" />
                        )}
                        <div ref={terminalEndRef} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
    </section>
  )
}