import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PartnersSection } from './components/PartnersSection';
import { PlaybookSection } from './components/PlaybookSection';
import { TeamSection } from './components/TeamSection';
import { ClickSpark } from './components/ui/ClickSpark';
import { ScrollProgress } from './components/ui/ScrollProgress';

export default function App() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark sparkColor="#f2f2ef" sparkRadius={28} sparkCount={9} sparkSize={11}>
        <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#050505] text-[#f2f2ef]">
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero onContactClick={scrollToContact} />
            <AboutSection />
            <PlaybookSection />
            <TeamSection />
            <PartnersSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
