import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('Portfolio UI ErrorBoundary caught:', error, info);
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ivory px-6 text-ink">
          <div className="max-w-lg border border-ink/20 bg-white p-8">
            <p className="font-mono text-xs tracking-[0.16em] text-electric uppercase">
              Application Error
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">
              Something went wrong rendering this view.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Reload the page to restore the portfolio experience.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex cursor-pointer items-center bg-ink px-5 py-2.5 font-display text-sm font-medium text-ivory transition-colors hover:bg-electric"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
