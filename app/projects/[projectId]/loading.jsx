import React from 'react';
import { Skeleton, TaskBoardSkeleton, ActivityFeedSkeleton } from '@/components/ui/Skeleton';

export default function ProjectLoading() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-7 w-64" />
              <Skeleton className="h-4 w-96" />
            </div>
            <Skeleton className="h-10 w-28 rounded-lg" />
          </div>
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-14 rounded-xl" />
            ))}
          </div>
        </div>
      </div>

      {/* Main Skeleton */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <Skeleton className="h-14 w-full rounded-2xl" />
            <TaskBoardSkeleton />
          </div>
          <div className="lg:col-span-4">
            <ActivityFeedSkeleton />
          </div>
        </div>
      </div>
    </div>
  );
}
