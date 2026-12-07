import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PillarsSection } from './components/PillarsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { UniverseSection } from './components/UniverseSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-marfil)] text-[var(--color-carbon)] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PillarsSection />
        <ProjectsSection />
        <UniverseSection />
      </main>
      <ContactFooter />
    </div>
  );
}
