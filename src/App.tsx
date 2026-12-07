import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DiagnosticChecklistSection } from './components/DiagnosticChecklistSection';
import { StagnationSection } from './components/StagnationSection';
import { PillarsSection } from './components/PillarsSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { UniverseSection } from './components/UniverseSection';
import { ContactFooter } from './components/ContactFooter';

// Flujo principal orientado a conversión (CRO):
// Hero -> Autodiagnóstico -> Estancamiento -> Servicios -> Proceso -> Sobre mí -> Casos/Prueba Social -> Mi universo -> CTA Final y Contacto
export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-marfil)] text-[var(--color-carbon)] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <DiagnosticChecklistSection />
        <StagnationSection />
        <PillarsSection />
        <ProcessSection />
        <AboutSection />
        <ProjectsSection />
        <UniverseSection />
      </main>
      <ContactFooter />
    </div>
  );
}
