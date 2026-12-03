import { MotionConfig } from 'framer-motion';
import { ErrorBoundary } from '@/components/layout/ErrorBoundary';
import { AppRouter } from '@/app/router';

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AppRouter />
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
