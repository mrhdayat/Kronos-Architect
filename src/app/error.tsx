'use client';

import { useEffect } from 'react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-base text-charcoal">
      <h2 className="text-4xl font-sans font-bold tracking-tighter uppercase mb-4">Something went wrong</h2>
      <p className="font-mono text-charcoal/60 mb-8 max-w-md">
        An unexpected error occurred. Our team has been notified.
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-3 border border-charcoal/20 hover:border-bronze font-mono uppercase tracking-widest text-sm transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
