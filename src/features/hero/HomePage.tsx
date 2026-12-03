import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { pageTransitionVariants } from '@/animations/motionPresets';
import { HeroSection } from '@/features/hero/HeroSection';
import { SelectedProjectsSection } from '@/features/projects/SelectedProjectsSection';
import { CapabilitiesSection } from '@/features/skills/CapabilitiesSection';
import { AboutSection } from '@/features/about/AboutSection';
import { PhilosophySection } from '@/features/about/PhilosophySection';
import { ContactSection } from '@/features/contact/ContactSection';

export function HomePage() {
  useDocumentMeta({
    title: profile.isNamePlaceholder
      ? 'Software Engineer & Product Builder | Personal Portfolio'
      : `${profile.fullName} — ${profile.professionalTitle}`,
    description: profile.heroSupportingStatement,
    pathname: '/',
  });

  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit">
      <HeroSection />
      <SelectedProjectsSection />
      <CapabilitiesSection />
      <AboutSection />
      <PhilosophySection />
      <ContactSection />
    </motion.div>
  );
}
