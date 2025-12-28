// // src/components/SongPlayer/AudioVisualizer.tsx
// 'use client'

// import { useState, useEffect, useRef } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { 
//   Play, 
//   Pause, 
//   SkipBack, 
//   SkipForward, 
//   Volume2, 
//   VolumeX,
//   Repeat,
//   Music,
//   Heart,
//   Clock,
//   Type,
//   Sparkles,
//   Mic,
//   Waves
// } from 'lucide-react'
// import lyricsData from '@/data/lyrics.json'

// export default function AudioVisualizer() {
//   // Audio state
//   const [isPlaying, setIsPlaying] = useState(false)
//   const [currentTime, setCurrentTime] = useState(0)
//   const [duration, setDuration] = useState(0)
//   const [volume, setVolume] = useState(0.7)
//   const [isMuted, setIsMuted] = useState(false)
//   const [repeat, setRepeat] = useState(false)
  
//   // Lyrics state
//   const [displayedLyrics, setDisplayedLyrics] = useState<string>('')
//   const [isTyping, setIsTyping] = useState(false)
//   const [typingProgress, setTypingProgress] = useState(0)
  
//   // Refs
//   const audioRef = useRef<HTMLAudioElement>(null)
//   const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
//   const lyricQueueRef = useRef<string[]>([])
//   const fullLyricsRef = useRef<string>('')

//   // Initialize full lyrics text
//   useEffect(() => {
//     // Remove empty lines for better flow
//     const filteredLyrics = lyricsData.lyrics.filter(line => line.trim() !== '')
//     fullLyricsRef.current = filteredLyrics.join('\n\n')
//     lyricQueueRef.current = filteredLyrics
//   }, [])

//   // Set up audio event listeners
//   useEffect(() => {
//     const audio = audioRef.current
//     if (!audio) return

//     const handleLoadedMetadata = () => {
//       console.log('Audio loaded, duration:', audio.duration)
//       setDuration(audio.duration)
//     }

//     const handleTimeUpdate = () => {
//       setCurrentTime(audio.currentTime)
//     }

//     const handleEnded = () => {
//       setIsPlaying(false)
//       if (repeat) {
//         setTimeout(() => {
//           audio.currentTime = 0
//           audio.play()
//           setIsPlaying(true)
//           startLyricsTyping()
//         }, 500)
//       }
//     }

//     // Add event listeners
//     audio.addEventListener('loadedmetadata', handleLoadedMetadata)
//     audio.addEventListener('timeupdate', handleTimeUpdate)
//     audio.addEventListener('ended', handleEnded)

//     // Initial load
//     if (audio.readyState >= 1) { // HAVE_ENOUGH_DATA or more
//       setDuration(audio.duration)
//     }

//     // Cleanup
//     return () => {
//       audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
//       audio.removeEventListener('timeupdate', handleTimeUpdate)
//       audio.removeEventListener('ended', handleEnded)
      
//       // Clear typing timeout
//       if (typingTimeoutRef.current) {
//         clearTimeout(typingTimeoutRef.current)
//       }
//     }
//   }, [repeat])

//   // Start typing effect when song plays
//   useEffect(() => {
//     if (isPlaying) {
//       startLyricsTyping()
//     } else {
//       stopLyricsTyping()
//     }

//     return () => {
//       stopLyricsTyping()
//     }
//   }, [isPlaying])

//   const startLyricsTyping = () => {
//     if (isTyping) return
    
//     setIsTyping(true)
//     setDisplayedLyrics('')
//     setTypingProgress(0)
    
//     typeFullLyrics()
//   }

//   const stopLyricsTyping = () => {
//     if (typingTimeoutRef.current) {
//       clearTimeout(typingTimeoutRef.current)
//       typingTimeoutRef.current = null
//     }
//     setIsTyping(false)
//   }

//   const typeFullLyrics = () => {
//     const fullLyrics = fullLyricsRef.current
//     let currentChar = 0
//     const totalChars = fullLyrics.length
    
//     const typeNextChar = () => {
//       if (currentChar < totalChars) {
//         setDisplayedLyrics(fullLyrics.substring(0, currentChar + 1))
//         setTypingProgress((currentChar / totalChars) * 100)
//         currentChar++
        
//         // Calculate typing speed based on character
//         const currentCharText = fullLyrics.charAt(currentChar - 1)
//         const nextCharText = fullLyrics.charAt(currentChar)
//         const isPunctuation = [',', '.', '!', '?', ';', ':', '\n', ' '].includes(currentCharText)
//         const isDoubleLineBreak = currentCharText === '\n' && nextCharText === '\n'
        
//         // Adjust typing speed
//         let typingSpeed = 50 // Normal speed
//         if (isDoubleLineBreak) {
//           typingSpeed = 500 // Extra pause for paragraph breaks
//         } else if (isPunctuation) {
//           typingSpeed = 150 // Pause for punctuation
//         }
        
//         typingTimeoutRef.current = setTimeout(typeNextChar, typingSpeed)
//       } else {
//         setIsTyping(false)
//         typingTimeoutRef.current = null
//       }
//     }
    
//     typeNextChar()
//   }

//   // Audio controls
//   const togglePlay = async () => {
//     const audio = audioRef.current
//     if (!audio) return

//     try {
//       if (isPlaying) {
//         audio.pause()
//         setIsPlaying(false)
//       } else {
//         // If duration is 0, the audio might not be loaded yet
//         if (duration === 0) {
//           await audio.load()
//         }
        
//         await audio.play()
//         setIsPlaying(true)
//       }
//     } catch (error) {
//       console.error('Audio playback error:', error)
//       setIsPlaying(false)
//     }
//   }

//   const seekTo = (time: number) => {
//     const audio = audioRef.current
//     if (audio) {
//       audio.currentTime = time
//       setCurrentTime(time)
//     }
//   }

//   const skipBackward = () => {
//     const audio = audioRef.current
//     if (audio) {
//       const newTime = Math.max(0, audio.currentTime - 10)
//       audio.currentTime = newTime
//       setCurrentTime(newTime)
//     }
//   }

//   const skipForward = () => {
//     const audio = audioRef.current
//     if (audio) {
//       const newTime = Math.min(duration, audio.currentTime + 10)
//       audio.currentTime = newTime
//       setCurrentTime(newTime)
//     }
//   }

//   const toggleMute = () => {
//     const audio = audioRef.current
//     if (audio) {
//       audio.muted = !isMuted
//       setIsMuted(!isMuted)
//     }
//   }

//   const handleVolumeChange = (value: number) => {
//     const audio = audioRef.current
//     if (audio) {
//       setVolume(value)
//       audio.volume = value
//     }
//   }

//   const formatTime = (time: number) => {
//     if (isNaN(time) || !isFinite(time)) return '0:00'
//     const minutes = Math.floor(time / 60)
//     const seconds = Math.floor(time % 60)
//     return `${minutes}:${seconds.toString().padStart(2, '0')}`
//   }

//   // Handle progress bar click
//   const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
//     const progressBar = e.currentTarget
//     const rect = progressBar.getBoundingClientRect()
//     const x = e.clientX - rect.left
//     const percentage = Math.max(0, Math.min(1, x / rect.width))
//     const newTime = percentage * duration
//     seekTo(newTime)
//   }

//   // Handle progress bar drag
//   const [isDragging, setIsDragging] = useState(false)

//   const handleDragStart = (e: React.MouseEvent<HTMLDivElement>) => {
//     setIsDragging(true)
//     const progressBar = e.currentTarget
//     const rect = progressBar.getBoundingClientRect()
//     const x = e.clientX - rect.left
//     const percentage = Math.max(0, Math.min(1, x / rect.width))
//     const newTime = percentage * duration
//     seekTo(newTime)
    
//     const handleMouseMove = (moveEvent: MouseEvent) => {
//       if (!isDragging) return
//       const rect = progressBar.getBoundingClientRect()
//       const x = moveEvent.clientX - rect.left
//       const percentage = Math.max(0, Math.min(1, x / rect.width))
//       const newTime = percentage * duration
//       seekTo(newTime)
//     }
    
//     const handleMouseUp = () => {
//       setIsDragging(false)
//       document.removeEventListener('mousemove', handleMouseMove)
//       document.removeEventListener('mouseup', handleMouseUp)
//     }
    
//     document.addEventListener('mousemove', handleMouseMove)
//     document.addEventListener('mouseup', handleMouseUp)
    
//     e.preventDefault()
//   }

//   // Calculate progress percentage
//   const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0

//   // Debug log to see what's happening
//   useEffect(() => {
//     console.log('Progress update:', {
//       currentTime,
//       duration,
//       progressPercentage,
//       isPlaying
//     })
//   }, [currentTime, duration, progressPercentage, isPlaying])

//   return (
//     <section id="song-player" className="min-h-screen py-24 bg-gradient-to-b from-dark-900 to-dark-800 relative overflow-hidden">
//       {/* Advanced Background Elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         {/* Animated Grid */}
//         <div className="absolute inset-0 bg-grid-pattern bg-[size:50px_50px] opacity-10 animate-float-slow" />
        
//         {/* Floating Particles */}
//         {[...Array(50)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-1 h-1 bg-primary/30 rounded-full"
//             animate={{
//               y: [0, -100],
//               x: [0, Math.sin(i) * 50],
//               opacity: [0, 1, 0],
//             }}
//             transition={{
//               duration: 3 + Math.random() * 2,
//               repeat: Infinity,
//               delay: i * 0.1,
//               ease: "linear",
//             }}
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//             }}
//           />
//         ))}
//       </div>
      
//       {/* Glowing Orbs */}
//       <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary rounded-full filter blur-[128px] opacity-20 animate-float-slow" />
//       <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary rounded-full filter blur-[128px] opacity-15 animate-float-medium" />

//       <div className="container mx-auto px-4 relative z-10">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-20"
//         >
//           <div className="inline-flex items-center gap-4 mb-6">
//             <Sparkles className="w-8 h-8 text-primary animate-pulse-soft" />
//             <span className="text-primary font-semibold tracking-widest text-lg uppercase bg-gradient-to-r from-primary/20 to-secondary/20 px-6 py-2 rounded-full">
//               Your Personal Song
//             </span>
//             <Heart className="w-8 h-8 text-secondary fill-secondary animate-pulse" />
//           </div>
          
//           <h2 className="text-6xl md:text-8xl font-bold mb-6">
//             <span className="text-gradient block">Across All</span>
//             <span className="text-gradient-accent block">Birthdays</span>
//           </h2>
          
//           <p className="text-2xl text-light/80 max-w-3xl mx-auto italic font-serif">
//             &quot;A song written just for you, from a world away&quot;
//           </p>
//         </motion.div>

//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//             {/* Left Column - Audio Player & Visualizer */}
//             <motion.div
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="space-y-8"
//             >
//               {/* Enhanced Visualizer */}
//               <div className="bg-gradient-to-br from-dark/80 to-dark-800/90 backdrop-blur-xl rounded-3xl p-8 border border-primary/30 shadow-2xl">
//                 {/* Song Header */}
//                 <div className="flex items-center justify-between mb-8">
//                   <div className="flex items-center gap-4">
//                     <div className="relative">
//                       <div className="w-16 h-16 rounded-2xl bg-gradient-cyber flex items-center justify-center">
//                         <Music className="w-8 h-8 text-white" />
//                       </div>
//                       <div className="absolute -inset-2 bg-primary/20 blur-xl rounded-2xl" />
//                     </div>
//                     <div>
//                       <h3 className="text-3xl font-bold text-light">{lyricsData.title}</h3>
//                       <div className="flex items-center gap-2 mt-1">
//                         <Mic className="w-4 h-4 text-secondary" />
//                         <p className="text-light/70">{lyricsData.artist}</p>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <div className="flex items-center gap-2 text-accent mb-1">
//                       <Clock className="w-5 h-5" />
//                       <span className="font-mono text-lg">{formatTime(duration)}</span>
//                     </div>
//                     <div className="text-sm text-light/50">Total Duration</div>
//                   </div>
//                 </div>

//                 {/* Advanced Visualizer */}
//                 <div className="relative h-64 rounded-2xl overflow-hidden bg-gradient-to-b from-dark-900 to-black border border-primary/20 mb-8 group">
//                   {/* Waveform Background */}
//                   <div className="absolute inset-0 opacity-20">
//                     <svg width="100%" height="100%" className="waveform">
//                       <defs>
//                         <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                           <stop offset="0%" stopColor="#00F5FF" />
//                           <stop offset="50%" stopColor="#FF2A6D" />
//                           <stop offset="100%" stopColor="#FFE66D" />
//                         </linearGradient>
//                       </defs>
//                       <path
//                         d="M0,100 Q25,50 50,100 T100,100"
//                         stroke="url(#waveGradient)"
//                         strokeWidth="2"
//                         fill="none"
//                       />
//                     </svg>
//                   </div>

//                   {/* Frequency Bars */}
//                   {isPlaying && (
//                     <div className="absolute inset-0 flex items-end justify-center gap-1 px-8">
//                       {Array.from({ length: 64 }).map((_, i) => (
//                         <motion.div
//                           key={i}
//                           className="w-2 bg-gradient-to-t from-primary via-secondary to-accent rounded-t-lg"
//                           animate={{
//                             height: [`${20 + Math.sin(i * 0.2) * 30}%`, `${40 + Math.sin(i * 0.4) * 40}%`, `${20 + Math.sin(i * 0.2) * 30}%`],
//                           }}
//                           transition={{
//                             duration: 0.5 + Math.sin(i) * 0.2,
//                             repeat: Infinity,
//                             delay: i * 0.02,
//                           }}
//                         />
//                       ))}
//                     </div>
//                   )}

//                   {/* Current Time Indicator */}
//                   <div className="absolute bottom-4 left-4">
//                     <div className="text-lg font-mono text-primary bg-black/50 px-4 py-2 rounded-full border border-primary/30">
//                       {formatTime(currentTime)}
//                     </div>
//                   </div>

//                   {/* Play State Indicator */}
//                   <div className="absolute top-4 right-4">
//                     <AnimatePresence>
//                       {isPlaying && (
//                         <motion.div
//                           initial={{ scale: 0 }}
//                           animate={{ scale: 1 }}
//                           exit={{ scale: 0 }}
//                           className="w-4 h-4 rounded-full bg-green-500 animate-ping"
//                         />
//                       )}
//                     </AnimatePresence>
//                   </div>
//                 </div>

//                 {/* Enhanced Progress Bar - SIMPLIFIED AND FIXED */}
//                 <div className="space-y-4">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm font-mono text-primary">{formatTime(currentTime)}</span>
//                     <div className="flex items-center gap-2">
//                       <Waves className="w-4 h-4 text-light/50" />
//                       <span className="text-sm font-mono text-light/50">{formatTime(duration)}</span>
//                     </div>
//                   </div>
//                   <div 
//                     className="relative h-3 bg-gradient-to-r from-dark-700 to-dark-800 rounded-full overflow-hidden cursor-pointer group"
//                     onClick={handleProgressClick}
//                   >
//                     {/* Progress Bar Background */}
//                     <div className="absolute inset-0 bg-gradient-to-r from-dark-700 to-dark-800" />
                    
//                     {/* Progress Bar Fill */}
//                     <div 
//                       className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-100"
//                       style={{ width: `${progressPercentage}%` }}
//                     />
                    
//                     {/* Draggable Handle */}
//                     {duration > 0 && (
//                       <div
//                         className="absolute h-6 w-6 -top-1.5 rounded-full bg-white cursor-grab active:cursor-grabbing shadow-neon border-2 border-dark hover:scale-125 transition-transform opacity-0 group-hover:opacity-100"
//                         style={{ left: `${Math.max(0, Math.min(progressPercentage, 100))}%` }}
//                         onMouseDown={(e) => {
//                           e.stopPropagation()
//                           handleDragStart(e as any)
//                         }}
//                       />
//                     )}
//                   </div>
//                 </div>

//                 {/* Player Controls */}
//                 <div className="mt-8 space-y-6">
//                   {/* Main Controls */}
//                   <div className="flex items-center justify-center gap-8">
//                     <button
//                       onClick={skipBackward}
//                       className="p-4 rounded-2xl bg-dark-700 hover:bg-dark-600 text-light hover:text-primary transition-all hover:scale-110 group"
//                       title="Skip back 10 seconds"
//                     >
//                       <SkipBack className="w-6 h-6 group-hover:animate-pulse" />
//                     </button>
                    
//                     <button
//                       onClick={togglePlay}
//                       className="p-6 rounded-3xl bg-gradient-cyber text-white shadow-neon hover:shadow-neon-secondary transition-all transform hover:scale-105 active:scale-95"
//                       title={isPlaying ? 'Pause' : 'Play'}
//                     >
//                       {isPlaying ? (
//                         <Pause className="w-10 h-10" />
//                       ) : (
//                         <Play className="w-10 h-10 ml-1" />
//                       )}
//                     </button>
                    
//                     <button
//                       onClick={skipForward}
//                       className="p-4 rounded-2xl bg-dark-700 hover:bg-dark-600 text-light hover:text-primary transition-all hover:scale-110 group"
//                       title="Skip forward 10 seconds"
//                     >
//                       <SkipForward className="w-6 h-6 group-hover:animate-pulse" />
//                     </button>
//                   </div>

//                   {/* Volume and Settings */}
//                   <div className="flex items-center justify-between gap-6">
//                     <div className="flex items-center gap-4 flex-1">
//                       <button
//                         onClick={toggleMute}
//                         className="p-3 rounded-xl hover:bg-dark-700 transition-all hover:scale-110"
//                         title={isMuted ? 'Unmute' : 'Mute'}
//                       >
//                         {isMuted ? (
//                           <VolumeX className="w-5 h-5 text-light/60" />
//                         ) : (
//                           <Volume2 className="w-5 h-5 text-primary" />
//                         )}
//                       </button>
                      
//                       <div className="flex-1 relative">
//                         <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
//                           <div 
//                             className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-100"
//                             style={{ width: `${isMuted ? 0 : volume * 100}%` }}
//                           />
//                         </div>
//                         <input
//                           type="range"
//                           min="0"
//                           max="1"
//                           step="0.01"
//                           value={isMuted ? 0 : volume}
//                           onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
//                           className="absolute top-0 left-0 w-full h-2 opacity-0 cursor-pointer"
//                         />
//                       </div>
                      
//                       <span className="text-sm font-mono text-light/60 min-w-[40px]">
//                         {isMuted ? 'MUTED' : `${Math.round(volume * 100)}%`}
//                       </span>
//                     </div>

//                     <button
//                       onClick={() => setRepeat(!repeat)}
//                       className={`p-3 rounded-xl transition-all ${
//                         repeat 
//                           ? 'bg-accent/20 text-accent shadow-neon-accent' 
//                           : 'hover:bg-dark-700 text-light/60 hover:text-light'
//                       }`}
//                       title={repeat ? 'Repeat: ON' : 'Repeat: OFF'}
//                     >
//                       <Repeat className="w-5 h-5" />
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Player Stats */}
//               <div className="grid grid-cols-3 gap-4">
//                 <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-4 text-center border border-primary/10">
//                   <div className="text-2xl font-bold text-primary">{lyricQueueRef.current.length}</div>
//                   <div className="text-sm text-light/60 mt-1">Lyric Lines</div>
//                 </div>
//                 <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-4 text-center border border-secondary/10">
//                   <div className="text-2xl font-bold text-secondary">{Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}</div>
//                   <div className="text-sm text-light/60 mt-1">Song Length</div>
//                 </div>
//                 <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-4 text-center border border-accent/10">
//                   <div className="text-2xl font-bold text-accent">{isPlaying ? 'LIVE' : 'READY'}</div>
//                   <div className="text-sm text-light/60 mt-1">Status</div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Right Column - Lyrics Display */}
//             <motion.div
//               initial={{ opacity: 0, x: 30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//               className="space-y-8"
//             >
//               {/* Lyrics Container */}
//               <div className="bg-gradient-to-br from-dark/90 to-dark-900/90 backdrop-blur-xl rounded-3xl p-8 border border-accent/30 h-[600px] flex flex-col shadow-2xl relative overflow-hidden">
//                 {/* Header */}
//                 <div className="flex items-center gap-4 mb-8">
//                   <div className="relative">
//                     <Type className="w-8 h-8 text-accent" />
//                     <div className="absolute -inset-2 bg-accent/10 blur-sm rounded-full" />
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-bold text-light">Live Lyrics Display</h3>
//                     <p className="text-light/60 text-sm">Words flow with the melody</p>
//                   </div>
//                   <div className="ml-auto flex items-center gap-3">
//                     <div className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30">
//                       <span className="text-primary text-sm font-mono">
//                         Progress: {Math.round(typingProgress)}%
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Lyrics Display Area - SIMPLIFIED */}
//                 <div className="flex-1 relative overflow-hidden">
//                   {/* Background Glow */}
//                   <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-pulse" />
                  
//                   {/* Lyrics Text Area */}
//                   <div className="absolute inset-0 p-4 overflow-y-auto">
//                     <motion.div
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       className="text-2xl md:text-3xl text-light font-serif leading-relaxed whitespace-pre-line"
//                     >
//                       {displayedLyrics}
//                       {isTyping && (
//                         <motion.span
//                           animate={{ opacity: [1, 0] }}
//                           transition={{ repeat: Infinity, duration: 0.5 }}
//                           className="ml-1 text-primary"
//                         >
//                           ▋
//                         </motion.span>
//                       )}
//                     </motion.div>
                    
//                     {/* Empty State */}
//                     {!displayedLyrics && !isTyping && (
//                       <div className="h-full flex flex-col items-center justify-center">
//                         <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-6">
//                           <Music className="w-12 h-12 text-light/30" />
//                         </div>
//                         <p className="text-2xl text-light/50 italic text-center">
//                           Ready for your special song to begin...
//                         </p>
//                         <p className="text-light/40 mt-4">
//                           Click play to start the lyrics
//                         </p>
//                       </div>
//                     )}
//                   </div>

//                   {/* Typing Progress Bar */}
//                   {isTyping && (
//                     <div className="absolute bottom-0 left-0 right-0">
//                       <div className="h-1 bg-dark-700 rounded-full overflow-hidden">
//                         <motion.div
//                           className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-100"
//                           style={{ width: `${typingProgress}%` }}
//                         />
//                       </div>
//                     </div>
//                   )}
                  
//                   {/* Gradient overlay */}
//                   <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
//                 </div>

//                 {/* Status Bar */}
//                 <div className="mt-8 pt-6 border-t border-dark-700">
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center gap-4">
//                       <div className="flex items-center gap-2">
//                         <div className={`w-2 h-2 rounded-full ${isTyping ? 'bg-green-500 animate-pulse' : 'bg-accent'}`} />
//                         <span className="text-sm text-light/60">
//                           {isTyping ? 'Typing lyrics...' : 'Ready'}
//                         </span>
//                       </div>
//                       <div className="text-sm text-light/60">
//                         {Math.round(typingProgress)}% complete
//                       </div>
//                     </div>
//                     <div className="text-sm text-light/40 font-mono">
//                       {formatTime(currentTime)}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Personal Note */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: 0.6 }}
//                 className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 border border-primary/20 backdrop-blur-sm"
//               >
//                 <div className="flex items-start gap-4">
//                   <div className="relative">
//                     <Heart className="w-10 h-10 text-secondary fill-secondary" />
//                     <div className="absolute -inset-3 bg-secondary/10 blur-lg rounded-full" />
//                   </div>
//                   <div>
//                     <h4 className="text-2xl font-bold text-light mb-3">From My Heart</h4>
//                     <p className="text-light/80 leading-relaxed text-lg">
//                       Every word in this song was written with you in mind. 
//                       As the lyrics unfold, remember that each line carries a piece of my heart across the distance. 
//                       Happy birthday, my love. This song is my promise that no matter where we are, my love reaches you. ❤️
//                     </p>
//                   </div>
//                 </div>
//               </motion.div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
      
//       {/* Hidden audio element - REMOVED duplicate event handlers */}
//       <audio
//         ref={audioRef}
//         src="/audio/song.mp3"
//         preload="metadata"
//         className="hidden"
//       />
      
//       {/* Bottom Decoration */}
//       <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
//     </section>
//   )
// }

// src/components/SongPlayer/AudioVisualizer.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Repeat,
  Music,
  Heart,
  Clock,
  Type,
  Sparkles,
  Mic,
  Waves
} from 'lucide-react'
import lyricsData from '@/data/lyrics.json'

export default function AudioVisualizer() {
  // Audio state
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [repeat, setRepeat] = useState(false)
  
  // Lyrics state - SIMPLIFIED
  const [displayedLyrics, setDisplayedLyrics] = useState<string>('')
  const [isTyping, setIsTyping] = useState(false)
  const [typingProgress, setTypingProgress] = useState(0)
  
  // Refs
  const audioRef = useRef<HTMLAudioElement>(null)
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const fullLyricsRef = useRef<string>('')
  const totalCharsRef = useRef<number>(0)
  const currentCharIndexRef = useRef<number>(0)

  // Initialize full lyrics text
  useEffect(() => {
    // Remove empty lines for better flow
    const filteredLyrics = lyricsData.lyrics.filter(line => line.trim() !== '')
    fullLyricsRef.current = filteredLyrics.join('\n\n')
    totalCharsRef.current = fullLyricsRef.current.length
    currentCharIndexRef.current = 0
  }, [])

  // Set up audio event listeners
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      if (repeat) {
        setTimeout(() => {
          audio.currentTime = 0
          audio.play()
          setIsPlaying(true)
          resetLyrics()
        }, 500)
      }
    }

    // Add event listeners
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)

    // Initial load
    if (audio.readyState >= 1) {
      setDuration(audio.duration)
    }

    // Cleanup
    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
      
      // Clear typing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
        typingTimeoutRef.current = null
      }
    }
  }, [repeat])

  // Start/stop typing based on play state - SIMPLIFIED
  useEffect(() => {
    if (isPlaying && !isTyping) {
      // Start typing
      startLyricsTyping()
    } else if (!isPlaying && isTyping) {
      // Stop typing
      stopLyricsTyping()
    }

    return () => {
      if (!isPlaying && typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
        typingTimeoutRef.current = null
      }
    }
  }, [isPlaying])

  const startLyricsTyping = () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
      typingTimeoutRef.current = null
    }
    
    setIsTyping(true)
    // Start typing from current position
    typeNextCharacter()
  }

  const stopLyricsTyping = () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
      typingTimeoutRef.current = null
    }
    setIsTyping(false)
  }

  const resetLyrics = () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
      typingTimeoutRef.current = null
    }
    setDisplayedLyrics('')
    setTypingProgress(0)
    currentCharIndexRef.current = 0
    setIsTyping(false)
  }

  const typeNextCharacter = () => {
    const fullLyrics = fullLyricsRef.current
    const totalChars = totalCharsRef.current
    
    if (currentCharIndexRef.current >= totalChars || !isPlaying) {
      setIsTyping(false)
      return
    }

    // Update displayed text
    const newText = fullLyrics.substring(0, currentCharIndexRef.current + 1)
    setDisplayedLyrics(newText)
    setTypingProgress(((currentCharIndexRef.current + 1) / totalChars) * 100)
    
    // Calculate typing speed based on character
    const currentCharText = fullLyrics.charAt(currentCharIndexRef.current)
    const nextCharText = fullLyrics.charAt(currentCharIndexRef.current + 1)
    const isPunctuation = [',', '.', '!', '?', ';', ':', '\n', ' '].includes(currentCharText)
    const isDoubleLineBreak = currentCharText === '\n' && nextCharText === '\n'
    
    // Adjust typing speed
    let typingSpeed = 50 // Normal speed
    if (isDoubleLineBreak) {
      typingSpeed = 500 // Extra pause for paragraph breaks
    } else if (isPunctuation) {
      typingSpeed = 150 // Pause for punctuation
    }
    
    // Move to next character
    currentCharIndexRef.current++
    
    // Schedule next character
    typingTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        typeNextCharacter()
      }
    }, typingSpeed)
  }

  // Reset lyrics when song seeks to beginning
  const resetLyricsIfNeeded = (newTime: number) => {
    if (newTime < 5 && currentCharIndexRef.current > totalCharsRef.current * 0.1) {
      resetLyrics()
    }
  }

  // Audio controls
  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      if (isPlaying) {
        audio.pause()
        setIsPlaying(false)
      } else {
        // If duration is 0, the audio might not be loaded yet
        if (duration === 0) {
          await audio.load()
        }
        
        await audio.play()
        setIsPlaying(true)
      }
    } catch (error) {
      console.error('Audio playback error:', error)
      setIsPlaying(false)
    }
  }

  const seekTo = (time: number) => {
    const audio = audioRef.current
    if (audio) {
      resetLyricsIfNeeded(time)
      audio.currentTime = time
      setCurrentTime(time)
    }
  }

  const skipBackward = () => {
    const audio = audioRef.current
    if (audio) {
      const newTime = Math.max(0, audio.currentTime - 10)
      resetLyricsIfNeeded(newTime)
      audio.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const skipForward = () => {
    const audio = audioRef.current
    if (audio) {
      const newTime = Math.min(duration, audio.currentTime + 10)
      audio.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (audio) {
      audio.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (value: number) => {
    const audio = audioRef.current
    if (audio) {
      setVolume(value)
      audio.volume = value
    }
  }

  const formatTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  // Handle progress bar click
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const progressBar = e.currentTarget
    const rect = progressBar.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = Math.max(0, Math.min(1, x / rect.width))
    const newTime = percentage * duration
    seekTo(newTime)
  }

  // Handle progress bar drag
  const [isDragging, setIsDragging] = useState(false)

  const handleDragStart = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true)
    const progressBar = e.currentTarget
    const rect = progressBar.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = Math.max(0, Math.min(1, x / rect.width))
    const newTime = percentage * duration
    resetLyricsIfNeeded(newTime)
    seekTo(newTime)
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!isDragging) return
      const rect = progressBar.getBoundingClientRect()
      const x = moveEvent.clientX - rect.left
      const percentage = Math.max(0, Math.min(1, x / rect.width))
      const newTime = percentage * duration
      resetLyricsIfNeeded(newTime)
      seekTo(newTime)
    }
    
    const handleMouseUp = () => {
      setIsDragging(false)
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
    
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    
    e.preventDefault()
  }

  // Calculate progress percentage
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <section id="song-player" className="min-h-screen py-24 bg-gradient-to-b from-dark-900 to-dark-800 relative overflow-hidden">
      {/* Advanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-grid-pattern bg-[size:50px_50px] opacity-10 animate-float-slow" />
        
        {/* Floating Particles */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            animate={{
              y: [0, -100],
              x: [0, Math.sin(i) * 50],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "linear",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
      
      {/* Glowing Orbs */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary rounded-full filter blur-[128px] opacity-20 animate-float-slow" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary rounded-full filter blur-[128px] opacity-15 animate-float-medium" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <Sparkles className="w-8 h-8 text-primary animate-pulse-soft" />
            <span className="text-primary font-semibold tracking-widest text-lg uppercase bg-gradient-to-r from-primary/20 to-secondary/20 px-6 py-2 rounded-full">
              A Personal Song - Just for you MyLOVE!
            </span>
            <Heart className="w-8 h-8 text-secondary fill-secondary animate-pulse" />
          </div>
          
          <h2 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-gradient block">Across All</span>
            <span className="text-gradient-accent block">Birthdays</span>
          </h2>
          
          <p className="text-2xl text-light/80 max-w-3xl mx-auto italic font-serif">
            &quot;A song written just for you, from a world away&quot;
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Audio Player & Visualizer */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Enhanced Visualizer */}
              <div className="bg-gradient-to-br from-dark/80 to-dark-800/90 backdrop-blur-xl rounded-3xl p-8 border border-primary/30 shadow-2xl">
                {/* Song Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-cyber flex items-center justify-center">
                        <Music className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -inset-2 bg-primary/20 blur-xl rounded-2xl" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-light">{lyricsData.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Mic className="w-4 h-4 text-secondary" />
                        <p className="text-light/70">{lyricsData.artist}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-accent mb-1">
                      <Clock className="w-5 h-5" />
                      <span className="font-mono text-lg">{formatTime(duration)}</span>
                    </div>
                    <div className="text-sm text-light/50">Total Duration</div>
                  </div>
                </div>

                {/* Advanced Visualizer */}
                <div className="relative h-64 rounded-2xl overflow-hidden bg-gradient-to-b from-dark-900 to-black border border-primary/20 mb-8 group">
                  {/* Waveform Background */}
                  <div className="absolute inset-0 opacity-20">
                    <svg width="100%" height="100%" className="waveform">
                      <defs>
                        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#00F5FF" />
                          <stop offset="50%" stopColor="#FF2A6D" />
                          <stop offset="100%" stopColor="#FFE66D" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,100 Q25,50 50,100 T100,100"
                        stroke="url(#waveGradient)"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </div>

                  {/* Frequency Bars */}
                  {isPlaying && (
                    <div className="absolute inset-0 flex items-end justify-center gap-1 px-8">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-2 bg-gradient-to-t from-primary via-secondary to-accent rounded-t-lg"
                          animate={{
                            height: [`${20 + Math.sin(i * 0.2) * 30}%`, `${40 + Math.sin(i * 0.4) * 40}%`, `${20 + Math.sin(i * 0.2) * 30}%`],
                          }}
                          transition={{
                            duration: 0.5 + Math.sin(i) * 0.2,
                            repeat: Infinity,
                            delay: i * 0.02,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Current Time Indicator */}
                  <div className="absolute bottom-4 left-4">
                    <div className="text-lg font-mono text-primary bg-black/50 px-4 py-2 rounded-full border border-primary/30">
                      {formatTime(currentTime)}
                    </div>
                  </div>

                  {/* Play State Indicator */}
                  <div className="absolute top-4 right-4">
                    <AnimatePresence>
                      {isPlaying && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="w-4 h-4 rounded-full bg-green-500 animate-ping"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Enhanced Progress Bar */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono text-primary">{formatTime(currentTime)}</span>
                    <div className="flex items-center gap-2">
                      <Waves className="w-4 h-4 text-light/50" />
                      <span className="text-sm font-mono text-light/50">{formatTime(duration)}</span>
                    </div>
                  </div>
                  <div 
                    className="relative h-3 bg-gradient-to-r from-dark-700 to-dark-800 rounded-full overflow-hidden cursor-pointer group"
                    onClick={handleProgressClick}
                  >
                    {/* Progress Bar Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-dark-700 to-dark-800" />
                    
                    {/* Progress Bar Fill */}
                    <div 
                      className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-100"
                      style={{ width: `${progressPercentage}%` }}
                    />
                    
                    {/* Draggable Handle */}
                    {duration > 0 && (
                      <div
                        className="absolute h-6 w-6 -top-1.5 rounded-full bg-white cursor-grab active:cursor-grabbing shadow-neon border-2 border-dark hover:scale-125 transition-transform opacity-0 group-hover:opacity-100"
                        style={{ left: `${Math.max(0, Math.min(progressPercentage, 100))}%` }}
                        onMouseDown={(e) => {
                          e.stopPropagation()
                          handleDragStart(e as any)
                        }}
                      />
                    )}
                  </div>
                </div>

                {/* Player Controls */}
                <div className="mt-8 space-y-6">
                  {/* Main Controls */}
                  <div className="flex items-center justify-center gap-8">
                    <button
                      onClick={skipBackward}
                      className="p-4 rounded-2xl bg-dark-700 hover:bg-dark-600 text-light hover:text-primary transition-all hover:scale-110 group"
                      title="Skip back 10 seconds"
                    >
                      <SkipBack className="w-6 h-6 group-hover:animate-pulse" />
                    </button>
                    
                    <button
                      onClick={togglePlay}
                      className="p-6 rounded-3xl bg-gradient-cyber text-white shadow-neon hover:shadow-neon-secondary transition-all transform hover:scale-105 active:scale-95"
                      title={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? (
                        <Pause className="w-10 h-10" />
                      ) : (
                        <Play className="w-10 h-10 ml-1" />
                      )}
                    </button>
                    
                    <button
                      onClick={skipForward}
                      className="p-4 rounded-2xl bg-dark-700 hover:bg-dark-600 text-light hover:text-primary transition-all hover:scale-110 group"
                      title="Skip forward 10 seconds"
                    >
                      <SkipForward className="w-6 h-6 group-hover:animate-pulse" />
                    </button>
                  </div>

                  {/* Volume and Settings */}
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-4 flex-1">
                      <button
                        onClick={toggleMute}
                        className="p-3 rounded-xl hover:bg-dark-700 transition-all hover:scale-110"
                        title={isMuted ? 'Unmute' : 'Mute'}
                      >
                        {isMuted ? (
                          <VolumeX className="w-5 h-5 text-light/60" />
                        ) : (
                          <Volume2 className="w-5 h-5 text-primary" />
                        )}
                      </button>
                      
                      <div className="flex-1 relative">
                        <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-100"
                            style={{ width: `${isMuted ? 0 : volume * 100}%` }}
                          />
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.01"
                          value={isMuted ? 0 : volume}
                          onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                          className="absolute top-0 left-0 w-full h-2 opacity-0 cursor-pointer"
                        />
                      </div>
                      
                      <span className="text-sm font-mono text-light/60 min-w-[40px]">
                        {isMuted ? 'MUTED' : `${Math.round(volume * 100)}%`}
                      </span>
                    </div>

                    <button
                      onClick={() => setRepeat(!repeat)}
                      className={`p-3 rounded-xl transition-all ${
                        repeat 
                          ? 'bg-accent/20 text-accent shadow-neon-accent' 
                          : 'hover:bg-dark-700 text-light/60 hover:text-light'
                      }`}
                      title={repeat ? 'Repeat: ON' : 'Repeat: OFF'}
                    >
                      <Repeat className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Player Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-4 text-center border border-primary/10">
                  <div className="text-2xl font-bold text-primary">{lyricsData.lyrics.filter(line => line.trim() !== '').length}</div>
                  <div className="text-sm text-light/60 mt-1">Lyric Lines</div>
                </div>
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-4 text-center border border-secondary/10">
                  <div className="text-2xl font-bold text-secondary">{Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}</div>
                  <div className="text-sm text-light/60 mt-1">Song Length</div>
                </div>
                <div className="bg-dark-800/50 backdrop-blur-sm rounded-2xl p-4 text-center border border-accent/10">
                  <div className="text-2xl font-bold text-accent">{isPlaying ? 'LIVE' : 'READY'}</div>
                  <div className="text-sm text-light/60 mt-1">Status</div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Lyrics Display */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Lyrics Container */}
              <div className="bg-gradient-to-br from-dark/90 to-dark-900/90 backdrop-blur-xl rounded-3xl p-8 border border-accent/30 h-[600px] flex flex-col shadow-2xl relative overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative">
                    <Type className="w-8 h-8 text-accent" />
                    <div className="absolute -inset-2 bg-accent/10 blur-sm rounded-full" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-light">Live Lyrics Display</h3>
                    <p className="text-light/60 text-sm">Words flow with the melody</p>
                  </div>
                  <div className="ml-auto flex items-center gap-3">
                    <div className="px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30">
                      <span className="text-primary text-sm font-mono">
                        Progress: {Math.round(typingProgress)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Lyrics Display Area */}
                <div className="flex-1 relative overflow-hidden">
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-pulse" />
                  
                  {/* Lyrics Text Area */}
                  <div className="absolute inset-0 p-4 overflow-y-auto">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-2xl md:text-3xl text-light font-serif leading-relaxed whitespace-pre-line"
                    >
                      {displayedLyrics}
                      {isTyping && (
                        <motion.span
                          animate={{ opacity: [1, 0] }}
                          transition={{ repeat: Infinity, duration: 0.5 }}
                          className="ml-1 text-primary"
                        >
                          ▋
                        </motion.span>
                      )}
                    </motion.div>
                    
                    {/* Empty State */}
                    {!displayedLyrics && !isTyping && (
                      <div className="h-full flex flex-col items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-6">
                          <Music className="w-12 h-12 text-light/30" />
                        </div>
                        <p className="text-2xl text-light/50 italic text-center">
                          Ready for your special song to begin...
                        </p>
                        <p className="text-light/40 mt-4">
                          Click play to start the lyrics
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Typing Progress Bar */}
                  {isTyping && (
                    <div className="absolute bottom-0 left-0 right-0">
                      <div className="h-1 bg-dark-700 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-100"
                          style={{ width: `${typingProgress}%` }}
                        />
                      </div>
                    </div>
                  )}
                  
                  {/* Gradient overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
                </div>

                {/* Status Bar */}
                <div className="mt-8 pt-6 border-t border-dark-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isTyping ? 'bg-green-500 animate-pulse' : 'bg-accent'}`} />
                        <span className="text-sm text-light/60">
                          {isTyping ? 'Typing lyrics...' : 'Ready'}
                        </span>
                      </div>
                      <div className="text-sm text-light/60">
                        {Math.round(typingProgress)}% complete
                      </div>
                    </div>
                    <div className="text-sm text-light/40 font-mono">
                      {formatTime(currentTime)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Note */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 border border-primary/20 backdrop-blur-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <Heart className="w-10 h-10 text-secondary fill-secondary" />
                    <div className="absolute -inset-3 bg-secondary/10 blur-lg rounded-full" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-light mb-3">From My Heart</h4>
                    <p className="text-light/80 leading-relaxed text-lg">
                      Every word in this song was written with you in mind. 
                      As the lyrics unfold, remember that each line carries a piece of my heart across the distance. 
                      Happy birthday, my love. This song is my promise that no matter where we are, my love reaches you. ❤️
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src="/audio/song.mp3"
        preload="metadata"
        className="hidden"
      />
      
      {/* Bottom Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
    </section>
  )
}