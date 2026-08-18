'use client';

import React, { useEffect } from 'react';
import { ErrorState } from '@/components/ui/ErrorState';
import { Button } from '@/components/ui/Button';
import { Home } from 'lucide-react';
import Link from 'next/link';

export default function ProjectError({ error, reset }) {
  useEffect(() => {
    // Log unexpected client error
    console.error('Project page error boundary caught:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-4">
        <ErrorState
          title="Project Page Error"
          message={error?.message || 'An error occurred while loading this project view.'}
          error={error}
          onRetry={() => reset()}
        />

        <div className="text-center">
          <Link href="/projects/proj-101">
            <Button variant="ghost" size="sm" icon={Home}>
              Return to Default Project
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
