'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/States';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled page error:', error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-20">
      <ErrorState
        title="Something went wrong while loading this page"
        message="An unexpected error occurred. Please try again or return to the homepage."
        onRetry={reset}
      />
      <div className="mt-6 text-center">
        <Button href="/" variant="outline" size="md">
          Back to Homepage
        </Button>
      </div>
    </div>
  );
}
