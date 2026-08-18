'use client';

import React from 'react';
import { formatDistanceToNow, format } from 'date-fns';
import {
  Calendar,
  User,
  CheckCircle2,
  Clock,
  Circle,
  MessageSquare,
  Shield,
  Layers,
} from 'lucide-react';
import { Drawer } from '../../ui/Drawer';
import { Badge } from '../../ui/Badge';
import { Select } from '../../ui/Select';
import { Skeleton } from '../../ui/Skeleton';
import { ErrorState } from '../../ui/ErrorState';
import { CommentList } from './CommentList';
import { CommentForm } from './CommentForm';
import { useTask } from '@/lib/hooks/useTask';
import { useUpdateTaskStatus } from '@/lib/hooks/useUpdateTaskStatus';
import { useRoleSimulator } from '../../providers/RoleSimulatorProvider';
import { MOCK_USERS, TASK_STATUS_CONFIG } from '@/lib/types';

export function TaskDetailDrawer({
  isOpen,
  onClose,
  projectId,
  taskId,
}) {
  const { permissions } = useRoleSimulator();
  const { data: task, isLoading, isError, error, refetch } = useTask(projectId, taskId);
  const updateStatusMutation = useUpdateTaskStatus(projectId);

  const statusConfig = task ? TASK_STATUS_CONFIG[task.status] || TASK_STATUS_CONFIG.todo : TASK_STATUS_CONFIG.todo;
  const assignee = task ? MOCK_USERS.find((u) => u.id === task.assigneeId) : null;
  const creator = task ? MOCK_USERS.find((u) => u.id === task.createdById) : null;

  const handleStatusSelect = (e) => {
    const newStatus = e.target.value;
    if (newStatus !== task?.status) {
      updateStatusMutation.mutate({ taskId, status: newStatus });
    }
  };

  const statusOptions = [
    { value: 'todo', label: 'To Do' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'done', label: 'Done' },
  ];

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={task ? `Task Details — ${task.id}` : 'Task Details'}>
      {isLoading && (
        <div className="space-y-6">
          <div className="space-y-3">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-10 rounded-xl" />
            <Skeleton className="h-10 rounded-xl" />
          </div>
          <div className="space-y-3 pt-6 border-t border-slate-100">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-16 w-full rounded-xl" />
          </div>
        </div>
      )}

      {isError && !isLoading && (
        <ErrorState
          title="Could not load task"
          message={error?.message || 'Failed to retrieve task details.'}
          error={error}
          onRetry={refetch}
        />
      )}

      {task && !isLoading && !isError && (
        <div className="space-y-6">
          {/* Status & ID Header */}
          <div className="flex items-center justify-between gap-2 pb-2">
            <Badge variant="default" size="sm" dotColor={statusConfig.dotColor} className={statusConfig.badgeClass}>
              {statusConfig.label}
            </Badge>
            <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
              {task.id}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-lg font-bold text-slate-900 leading-snug">
            {task.title}
          </h2>

          {/* Description */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Description
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap bg-slate-50/70 p-3.5 rounded-xl border border-slate-100">
              {task.description || 'No description provided for this task.'}
            </p>
          </div>

          {/* Metadata Controls (Status & Assignee) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
            {/* Status Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                Status
              </label>
              <select
                value={task.status}
                onChange={handleStatusSelect}
                disabled={!permissions.canChangeStatus || updateStatusMutation.isPending}
                className="w-full text-xs font-semibold rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer disabled:opacity-60"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Assignee */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                Assignee
              </label>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs">
                {assignee ? (
                  <>
                    <img src={assignee.avatar} alt={assignee.name} className="w-5 h-5 rounded-full object-cover" />
                    <span className="font-medium text-slate-800">{assignee.name}</span>
                  </>
                ) : (
                  <span className="text-slate-400 italic">Unassigned</span>
                )}
              </div>
            </div>
          </div>

          {/* Timestamps and Creator Meta */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 border-y border-slate-100 py-3">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Created {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}</span>
            </div>
            {creator && (
              <div className="flex items-center gap-1">
                <span>by</span>
                <strong className="text-slate-600 font-semibold">{creator.name}</strong>
              </div>
            )}
          </div>

          {/* Comments Section */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-slate-600" />
                <h3 className="text-sm font-bold text-slate-800">
                  Comments & Discussion ({task.comments?.length || 0})
                </h3>
              </div>
            </div>

            {/* Comments Thread */}
            <CommentList comments={task.comments || []} />

            {/* Add Comment Input */}
            <CommentForm projectId={projectId} taskId={taskId} />
          </div>
        </div>
      )}
    </Drawer>
  );
}
