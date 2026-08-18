'use client';

import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import {
  PlusCircle,
  ArrowRightLeft,
  UserCheck,
  MessageSquare,
  Activity as ActivityIcon,
} from 'lucide-react';
import { getActivityCopy, getActivityActionMeta } from '@/lib/activityCopy';
import { MOCK_USERS } from '@/lib/types';
import { Badge } from '../../ui/Badge';

export function ActivityItem({ activity }) {
  const meta = getActivityActionMeta(activity.action);
  const copy = getActivityCopy(activity);
  const actor = MOCK_USERS.find((u) => u.id === activity.actorId);

  let timeAgo = '';
  try {
    timeAgo = formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true });
  } catch {
    timeAgo = 'recently';
  }

  const renderIcon = () => {
    switch (activity.action) {
      case 'task_created':
        return <PlusCircle className="w-3.5 h-3.5 text-indigo-600" />;
      case 'status_changed':
        return <ArrowRightLeft className="w-3.5 h-3.5 text-blue-600" />;
      case 'assignee_changed':
        return <UserCheck className="w-3.5 h-3.5 text-amber-600" />;
      case 'comment_added':
        return <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />;
      default:
        return <ActivityIcon className="w-3.5 h-3.5 text-slate-600" />;
    }
  };

  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-100 last:border-0 group">
      {/* Icon bubble */}
      <div className="relative mt-0.5">
        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200 group-hover:scale-105 transition-transform">
          {renderIcon()}
        </div>
      </div>

      {/* Activity Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1.5 mb-0.5">
          <span className="text-[11px] font-semibold text-slate-900 truncate">
            {activity.actorName}
          </span>
          <span className="text-[10px] text-slate-400 shrink-0 font-medium">{timeAgo}</span>
        </div>

        <p className="text-xs text-slate-600 leading-snug">
          {copy}
        </p>

        {/* Action badge indicator */}
        <div className="mt-1.5 flex items-center gap-1.5">
          <Badge variant="default" size="xs" className={meta.badgeColor}>
            {meta.label}
          </Badge>
        </div>
      </div>
    </div>
  );
}
