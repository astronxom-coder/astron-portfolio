import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { PageLayout } from '@/components/layout/PageLayout';
import { HomePage } from '@/features/hero/HomePage';

const ProjectDetailPage = lazy(() => import('@/features/projects/ProjectDetailPage'));
const NotFoundPage = lazy(() => import('@/features/not-found/NotFoundPage'));

function RouteLoadingFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-plum px-6">
      <p className="font-mono text-xs tracking-[0.18em] text-lime uppercase">Loading View...</p>
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <PageLayout>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work/:slug" element={<ProjectDetailPage />} />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </PageLayout>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
