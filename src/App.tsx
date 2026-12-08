import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HomeSections } from './components/HomeSections';
import { ProgramSection } from './components/ProgramSection';
import { PrinciplesAndAboutSection } from './components/PrinciplesAndAboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { UpoznajJasnoModal } from './components/UpoznajJasnoModal';
import type { ProjectProposal } from './data/jasnoData';

const TRACKED_SECTIONS = [
  'pocetna',
  'program',
  'nacela',
  'o-nama',
  'projekti',
  'kontakt',
];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('pocetna');
  const [selectedProjectId, setSelectedProjectId] = useState<
    ProjectProposal['id'] | null
  >(null);
  const [upoznajOpen, setUpoznajOpen] = useState(false);

  const navigateToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.01,
      }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F3ED] text-[#20252B] overflow-x-hidden">
        <Navbar
          activeSection={activeSection}
          onNavigate={navigateToSection}
          onOpenUpoznaj={() => setUpoznajOpen(true)}
        />

        <main className="flex-1">
          <HeroSection onNavigate={navigateToSection} />

          <HomeSections
            onNavigate={navigateToSection}
            onSelectProject={(id) => setSelectedProjectId(id)}
          />

          <ProgramSection
            onNavigate={navigateToSection}
            onSelectProject={(id) => setSelectedProjectId(id)}
          />

          <PrinciplesAndAboutSection />

          <ProjectsSection
            onSelectProject={(id) => setSelectedProjectId(id)}
          />

          <ContactSection />
        </main>

        <Footer
          onNavigate={navigateToSection}
          onOpenUpoznaj={() => setUpoznajOpen(true)}
        />

        <BackToTop />

        <ProjectDetailModal
          projectId={selectedProjectId}
          onClose={() => setSelectedProjectId(null)}
          onNavigateToContact={() => navigateToSection('kontakt')}
        />

        <UpoznajJasnoModal
          isOpen={upoznajOpen}
          onClose={() => setUpoznajOpen(false)}
          onNavigate={navigateToSection}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
