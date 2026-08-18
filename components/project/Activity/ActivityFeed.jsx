'use client';

import React from 'react';
import { Activity, RefreshCw } from 'lucide-react';
import { useProjectActivity } from '@/lib/hooks/useProjectActivity';
import { ActivityItem } from './ActivityItem';
import { ActivityFeedSkeleton } from '../../ui/Skeleton';
import { ErrorState } from '../../ui/ErrorState';

export function ActivityFeed({ projectId }) {
  const {
    data: activities = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useProjectActivity(projectId);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-full sticky top-6">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition hover:bg-slate-50 disabled:opacity-50"
          title="Refresh activity feed"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin text-indigo-600' : ''}`} />
        </button>
      </div>

      {/* Body Content */}
      <div className="p-4 flex-1 overflow-y-auto max-h-[calc(100vh-220px)] divide-y divide-slate-100">
        {isLoading && <ActivityFeedSkeleton />}

        {isError && !isLoading && (
          <ErrorState
            title="Activity unavailable"
            message={error?.message || 'Could not fetch recent project activity.'}
            error={error}
            onRetry={refetch}
          />
        )}

        {!isLoading && !isError && activities.length === 0 && (
          <div className="text-center py-8 text-xs text-slate-400">
            No activity recorded yet for this project.
          </div>
        )}

        {!isLoading && !isError && activities.length > 0 && (
          <div>
            {activities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
