'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Heart, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0F]/50 to-[#0A0A0F]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-6xl mx-auto"
        >
          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold mb-6 tracking-tight">
              <span className="text-gradient">
                Happy Birthday
              </span>
            </h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex items-center justify-center gap-4 mb-8"
            >
              <Heart className="w-8 h-8 md:w-12 md:h-12 text-[#FF6B8B] fill-[#FF6B8B] animate-pulse" />
              <h2 className="text-3xl md:text-6xl font-bold text-[#F8F9FA]">
                My Love
              </h2>
              <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-[#00D4AA] animate-spin" style={{ animationDuration: '3s' }} />
            </motion.div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-xl md:text-2xl lg:text-3xl text-[#F8F9FA]/80 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            A digital journey coded with{' '}
            <span className="text-[#FF6B8B] font-semibold">infinite love</span>{' '}
            for your special day
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col items-center gap-8"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B8B] via-[#6B48FF] to-[#00D4AA] rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500" />
              <button
                onClick={() => {
                  document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="relative bg-[#0A0A0F] border-2 border-[#FF6B8B]/20 hover:border-[#FF6B8B]/40 px-8 py-4 rounded-2xl text-xl font-semibold transition-all duration-300 backdrop-blur-sm"
              >
                <span className="flex items-center gap-3">
                  <span className="text-gradient">Begin Our Journey</span>
                  <ChevronDown className="w-5 h-5 animate-bounce" />
                </span>
              </button>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-[#F8F9FA]/60 flex flex-col items-center gap-2"
            >
              <div className="text-sm">Scroll to explore</div>
              <div className="w-6 h-10 border-2 border-[#FF6B8B]/30 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-[#FF6B8B] rounded-full mt-2 animate-bounce" />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      {/* Floating decorative elements */}
//       <div className="absolute top-20 left-10 text-4xl text-primary/30 animate-float-slow">❤️</div>
//       <div className="absolute bottom-32 right-10 text-3xl text-secondary/30 animate-float-medium" style={{ animationDelay: '1s' }}>✨</div>
//       <div className="absolute top-1/3 right-20 text-5xl text-accent/20 animate-float-fast" style={{ animationDelay: '2s' }}>🎁</div>
//       <div className="absolute bottom-20 left-20 text-4xl text-primary/20 animate-float-slow" style={{ animationDelay: '3s' }}>💫</div>
    </div>
  )
}


// 'use client'

// import { motion } from 'framer-motion'
// import { ChevronDown, Heart, Sparkles } from 'lucide-react'

// export default function Hero() {
//   return (
//     <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-dark via-dark-800 to-dark">
//       {/* Animated gradient background */}
//       <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/5 animate-pulse-soft" />
      
//       {/* Floating particles */}
//       <div className="absolute inset-0 overflow-hidden">
//         {[...Array(20)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full bg-primary/20 animate-float-slow"
//             style={{
//               width: `${Math.random() * 20 + 5}px`,
//               height: `${Math.random() * 20 + 5}px`,
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 5}s`,
//               animationDuration: `${Math.random() * 10 + 10}s`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-4 relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="text-center max-w-6xl mx-auto"
//         >
//           {/* Decorative elements */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.3, duration: 0.8 }}
//             className="flex justify-center gap-3 mb-8"
//           >
//             {[...Array(3)].map((_, i) => (
//               <div
//                 key={i}
//                 className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-primary' : i === 1 ? 'bg-secondary' : 'bg-accent'} animate-pulse`}
//                 style={{ animationDelay: `${i * 0.2}s` }}
//               />
//             ))}
//           </motion.div>

//           {/* Main title */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5, duration: 1 }}
//           >
//             <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold mb-6 tracking-tighter">
//               <span className="text-gradient bg-clip-text">
//                 Happy Birthday
//               </span>
//             </h1>
            
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.8, duration: 0.8 }}
//               className="flex items-center justify-center gap-4 mb-8"
//             >
//               <Heart className="w-10 h-10 md:w-16 md:h-16 text-primary fill-primary animate-pulse-soft" />
//               <h2 className="text-4xl md:text-7xl font-bold text-light font-serif">
//                 My Love 💝
//               </h2>
//               <Sparkles className="w-10 h-10 md:w-16 md:h-16 text-accent animate-spin-slow" />
//             </motion.div>
//           </motion.div>

//           {/* Subtitle */}
//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 1, duration: 1 }}
//             className="text-xl md:text-3xl text-light/80 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
//           >
//             A digital journey coded with{' '}
//             <span className="text-primary font-semibold">infinite love</span>{' '}
//             for your special day ❤️
//           </motion.p>

//           {/* CTA Button */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.2, duration: 0.8 }}
//             className="flex flex-col items-center gap-8"
//           >
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })}
//               className="group relative px-10 py-5 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl text-2xl font-semibold text-white shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-500 overflow-hidden"
//             >

//               <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
              
//               <span className="relative flex items-center gap-4">
//                 Begin Our Journey
//                 <ChevronDown className="w-6 h-6 animate-bounce-slow" />
//               </span>
//             </motion.button>

//             {/* Scroll indicator */}
//             <motion.div
//               animate={{ y: [0, 10, 0] }}
//               transition={{ repeat: Infinity, duration: 2 }}
//               className="text-light/60 flex flex-col items-center gap-3"
//             >
//               <span className="text-sm font-medium tracking-wider">SCROLL TO EXPLORE</span>
//               <div className="w-8 h-14 border-2 border-primary/40 rounded-full flex justify-center p-1">
//                 <div className="w-1.5 h-3 bg-gradient-to-b from-primary to-secondary rounded-full mt-2 animate-bounce-slow" />
//               </div>
//             </motion.div>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Floating decorative elements */}
//       <div className="absolute top-20 left-10 text-4xl text-primary/30 animate-float-slow">❤️</div>
//       <div className="absolute bottom-32 right-10 text-3xl text-secondary/30 animate-float-medium" style={{ animationDelay: '1s' }}>✨</div>
//       <div className="absolute top-1/3 right-20 text-5xl text-accent/20 animate-float-fast" style={{ animationDelay: '2s' }}>🎁</div>
//       <div className="absolute bottom-20 left-20 text-4xl text-primary/20 animate-float-slow" style={{ animationDelay: '3s' }}>💫</div>
//     </div>
//   )
// }