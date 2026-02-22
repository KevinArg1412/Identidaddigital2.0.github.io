import { Navigation } from './components/Navigation';
import { HeroSection } from './sections/HeroSection';
import { IdentitySection } from './sections/IdentitySection';
import { RisksSection } from './sections/RisksSection';
import { IASection } from './sections/IASection';
import { PracticeSection } from './sections/PracticeSection';
import { ResourcesSection } from './sections/ResourcesSection';
import { Footer } from './components/Footer';
import { ElevenLabsAgent } from './components/ElevenLabsAgent';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <IdentitySection />
        <RisksSection />
        <IASection />
        <PracticeSection />
        <ResourcesSection />
      </main>
      <Footer />
      <ElevenLabsAgent />
    </div>
  );
}

export default App;
