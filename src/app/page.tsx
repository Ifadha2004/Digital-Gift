import Hero from '@/components/Hero/Hero'
import InteractiveTimeline from '@/components/Timeline/InteractiveTimeline'
import CodeEditor from '@/components/CodeLove/CodeEditor'
import AgeCalculator from '@/components/BirthdayCounter/AgeCalculator'
import AudioVisualizer from '@/components/SongPlayer/AudioVisualizer'
import HeartfeltMessage from '@/components/MessageSection/HeartfeltMessage'
import FloatingNotes from '@/components/MessagesInBottle/FloatingNotes'
import PromiseCountdown from '@/components/NextChapter/PromiseCountdown'
import PageTransition from '@/components/shared/PageTransition'

export default function Home() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        {/* Hero Section */}
        <section id="hero" className="min-h-screen relative">
          <Hero />
        </section>

        {/* Timeline Section */}
        <section id="timeline" className="min-h-screen py-20 relative">
          <InteractiveTimeline />
        </section>

        {/* Code Editor Section */}
        <section id="code-love" className="min-h-screen py-20 relative">
          <CodeEditor />
        </section>

        {/* Birthday Counter Section */}
        <section id="birthday-counter" className="min-h-screen py-20 relative">
          <AgeCalculator />
        </section>

        {/* Song Player Section */}
        <section id="song-player" className="min-h-screen py-20 relative">
          <AudioVisualizer />
        </section>

        {/* Message Section */}
        <section id="message" className="min-h-screen py-20 relative">
          <HeartfeltMessage />
        </section>

        {/* Floating Notes */}
        <section id="floating-notes" className="min-h-screen py-20 relative overflow-hidden">
          <FloatingNotes />
        </section>

        {/* Next Chapter */}
        <section id="next-chapter" className="min-h-screen py-20 relative">
          <PromiseCountdown />
        </section>
      </main>
    </PageTransition>
  )
}