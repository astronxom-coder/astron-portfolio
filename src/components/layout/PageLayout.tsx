import type { ReactNode } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { InstallAppPrompt } from '@/components/ui/InstallAppPrompt';

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="flex-1 pt-[76px]">
        {children}
      </main>
      <Footer />
      <InstallAppPrompt />
    </div>
  );
}
