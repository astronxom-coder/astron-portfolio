import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { PageLayout } from '@/components/layout/PageLayout';
import { HomePage } from '@/features/hero/HomePage';

const ProjectDetailPage = lazy(() => import('@/features/projects/ProjectDetailPage'));
const NotFoundPage = lazy(() => import('@/features/not-found/NotFoundPage'));

function RouteLoadingFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-ivory px-6">
      <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Loading View...</p>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <PageLayout>
      <Suspense fallback={<RouteLoadingFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </PageLayout>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <AnimatedRoutes />
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
