'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Heart, MessageCircle, Star, Target, Users, Sunrise, Moon, MapPin } from 'lucide-react'

const timelineData = [
  {
    date: 'Nov 2023',
    title: 'Our First Connection',
    description: 'The very first "Hi" that started it all. A simple hello that would change everything.',
    icon: <MessageCircle className="w-6 h-6" />,
    color: 'primary',
    emoji: '👋'
  },
  {
    date: 'Dec 2023 - Jan 2024',
    title: 'Becoming Close Friends',
    description: 'From strangers to friends, discovering each other\'s hearts and minds.',
    icon: <Users className="w-6 h-6" />,
    color: 'secondary',
    emoji: '💫'
  },
  {
    date: 'Jan - Feb 2024',
    title: 'Late Night Conversations',
    description: 'Countless hours talking about dreams, fears, and everything in between.',
    icon: <Moon className="w-6 h-6" />,
    color: 'accent',
    emoji: '💬'
  },
  {
    date: 'Feb 21, 2024',
    title: 'The First "I Love You"',
    description: 'The day you first said "I Love You So Much" - a moment that made my heart soar.',
    icon: <Heart className="w-6 h-6" />,
    color: 'primary',
    emoji: '💘'
  },
  {
    date: 'Feb 22, 2024',
    title: 'Our Love Began',
    description: 'The day we officially started loving each other, promising to be there through everything.',
    icon: <Heart className="w-6 h-6" />,
    color: 'secondary',
    emoji: '❤️'
  },
  {
    date: 'May 11, 2024',
    title: 'The Last Meeting',
    description: 'The last day I saw you, met you, and spoke to you in person. A memory I cherish every day.',
    icon: <Sunrise className="w-6 h-6" />,
    color: 'accent',
    emoji: '😢'
  },
  {
    date: 'May 12, 2024 - Present',
    title: 'Love Across Distance',
    description: 'Loving each other from afar, with our love growing stronger every single day.',
    icon: <MapPin className="w-6 h-6" />,
    color: 'primary',
    emoji: '📱'
  },
  {
    date: 'Jan 4, 2026',
    title: 'This Special Day',
    description: 'Celebrating you and the incredible person you are. Happy Birthday, my love!',
    icon: <Calendar className="w-6 h-6" />,
    color: 'secondary',
    emoji: '🎂'
  }
]

export default function InteractiveTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="timeline" className="py-24 bg-dark-800 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-pulse-soft" />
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
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-primary" />
            <span className="text-primary font-semibold tracking-widest text-sm uppercase">Our Love Story</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-primary" />
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Our Beautiful</span>
            <br />
            <span className="text-light">Journey</span>
          </h2>
          
          <p className="text-xl text-light/70 max-w-2xl mx-auto">
            A timeline of precious moments that brought us here today
          </p>
        </motion.div>

        <div ref={containerRef} className="relative max-w-6xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full">
            <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-accent opacity-20" />
            <motion.div
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary via-secondary to-accent origin-top"
              style={{ scaleY: pathLength }}
            />
          </div>

          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`flex items-center justify-between mb-24 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`p-8 rounded-3xl backdrop-blur-xl border border-dark-700 bg-dark-800/50 hover:border-${item.color}/40 transition-all duration-500 shadow-2xl shadow-${item.color}/10`}
                >
                  {/* Date badge */}
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${item.color}/20 border border-${item.color}/30 mb-6`}>
                    <div className={`w-2 h-2 rounded-full bg-${item.color} animate-pulse`} />
                    <span className={`text-sm font-semibold text-${item.color}`}>
                      {item.date}
                    </span>
                    <span className="text-lg">{item.emoji}</span>
                  </div>

                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${item.color}/20 mb-6`}>
                    <div className={`text-${item.color}`}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl md:text-3xl font-bold text-light mb-4">
                    {item.title}
                  </h3>
                  <p className="text-light/70 text-lg leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Memory indicator */}
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full bg-${item.color} animate-pulse`} />
                    <span className="text-sm text-light/50">Precious memory</span>
                  </div>
                </motion.div>
              </div>

              {/* Timeline dot */}
              <div className="relative z-10">
                <div className={`w-8 h-8 rounded-full border-4 border-dark bg-${item.color} shadow-2xl shadow-${item.color}`} />
                <div className={`absolute inset-0 w-8 h-8 rounded-full bg-${item.color} animate-ping opacity-30`} />
              </div>

              {/* Spacing */}
              <div className="w-5/12" />
            </motion.div>
          ))}
        </div>

        {/* Timeline footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="inline-flex items-center gap-6">
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            <span className="text-light/50 text-sm font-medium tracking-widest uppercase">
              And our story continues to grow every day...
            </span>
            <div className="w-32 h-px bg-gradient-to-l from-transparent via-primary to-transparent" />
          </div>
          
          {/* Love quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 max-w-3xl mx-auto"
          >
            <div className="p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-primary/20">
              <p className="text-2xl text-light/90 italic text-center">
                "Distance means so little when someone means so much. Our love grows stronger with each passing day, across every mile."
              </p>
              <div className="text-center mt-6">
                <div className="inline-flex items-center gap-2">
                  {[...Array(3)].map((_, i) => (
                    <Heart key={i} className="w-6 h-6 text-primary fill-primary animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}