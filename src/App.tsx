import { useCallback, useState } from 'react';
import { CinematicIntro, shouldPlayIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => shouldPlayIntro());

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}
      <div className={showIntro ? 'site-shell site-shell--under-intro' : 'site-shell'}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
