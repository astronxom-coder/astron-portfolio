import { useCallback, useState } from 'react';
import { profile } from '@/data/profile';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { IntroCurtain } from '@/features/hero/IntroCurtain';
import { HeroSection } from '@/features/hero/HeroSection';
import { SelectedProjectsSection } from '@/features/projects/SelectedProjectsSection';
import { CapabilitiesSection } from '@/features/skills/CapabilitiesSection';
import { AboutSection } from '@/features/about/AboutSection';
import { PhilosophySection } from '@/features/about/PhilosophySection';
import { ContactSection } from '@/features/contact/ContactSection';
import { ChapterTransition } from '@/components/ui/ChapterTransition';

export function HomePage() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useDocumentMeta({
    title: `${profile.fullName} — Software Engineer & Creative Product Builder`,
    description: profile.heroSupportingStatement,
    pathname: '/',
  });

  return (
    <div className="bg-plum">
      <IntroCurtain onComplete={handleIntroComplete} />
      <HeroSection introDone={introDone} />
      <SelectedProjectsSection />
      <ChapterTransition
        fromTheme="light"
        toTheme="dark"
        index="02"
        label="ENGINEERING UNIVERSE"
        accent="lime"
      />
      <CapabilitiesSection />
      <ChapterTransition
        fromTheme="dark"
        toTheme="light"
        index="03"
        label="STORY & CRAFT"
        accent="coral"
      />
      <AboutSection />
      <PhilosophySection />
      <ContactSection />
    </div>
  );
}
