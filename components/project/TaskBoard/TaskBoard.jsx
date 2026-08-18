'use client';

import React, { useState, useMemo } from 'react';
import { useTasks } from '@/lib/hooks/useTasks';
import { useUpdateTaskStatus } from '@/lib/hooks/useUpdateTaskStatus';
import { TASK_STATUSES, TASK_STATUS_CONFIG } from '@/lib/types';
import { TaskFilters } from './TaskFilters';
import { TaskColumn } from './TaskColumn';
import { TaskBoardSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '../../ui/ErrorState';
import { EmptyState } from '../../ui/EmptyState';

export function TaskBoard({
  projectId,
  onSelectTask,
  onOpenCreateTask,
}) {
  // Search & Filter state (UI-only state)
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');

  // Mobile active column tab
  const [activeMobileTab, setActiveMobileTab] = useState('all');

  // Data fetching hook
  const {
    data: tasksData,
    isLoading,
    isError,
    error,
    refetch,
  } = useTasks(projectId, {
    status: statusFilter,
    assigneeId: assigneeFilter,
    search: search,
  });

  // Optimistic update + rollback hook (Section 6 of spec)
  const updateStatusMutation = useUpdateTaskStatus(projectId);
  const [updatingTaskId, setUpdatingTaskId] = useState(null);

  // Extract tasks array safely from either array or paginated envelope
  const tasks = useMemo(() => {
    if (!tasksData) return [];
    if (Array.isArray(tasksData)) return tasksData;
    if (tasksData.tasks && Array.isArray(tasksData.tasks)) return tasksData.tasks;
    return [];
  }, [tasksData]);

  // Group tasks by status for columns
  const todoTasks = useMemo(() => tasks.filter((t) => t.status === TASK_STATUSES.TODO), [tasks]);
  const inProgressTasks = useMemo(() => tasks.filter((t) => t.status === TASK_STATUSES.IN_PROGRESS), [tasks]);
  const doneTasks = useMemo(() => tasks.filter((t) => t.status === TASK_STATUSES.DONE), [tasks]);

  const handleStatusChange = (taskId, newStatus) => {
    setUpdatingTaskId(taskId);
    updateStatusMutation.mutate(
      { taskId, status: newStatus },
      {
        onSettled: () => {
          setUpdatingTaskId(null);
        },
      }
    );
  };

  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setAssigneeFilter('all');
  };

  return (
    <div className="space-y-4">
      {/* Search & Filters */}
      <TaskFilters
        search={search}
        onSearchChange={setSearch}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        assigneeId={assigneeFilter}
        onAssigneeChange={setAssigneeFilter}
        onResetFilters={handleResetFilters}
        totalResults={tasks.length}
      />

      {/* Loading Skeleton */}
      {isLoading && <TaskBoardSkeleton />}

      {/* Panel Error with Retry */}
      {isError && !isLoading && (
        <ErrorState
          title="Could not load tasks"
          message={error?.message || 'Failed to retrieve project tasks. Please try again.'}
          error={error}
          onRetry={refetch}
        />
      )}

      {/* Content */}
      {!isLoading && !isError && (
        <>
          {tasks.length === 0 ? (
            <EmptyState
              title={search || statusFilter !== 'all' || assigneeFilter !== 'all' ? 'No matching tasks' : 'No tasks created yet'}
              description={
                search || statusFilter !== 'all' || assigneeFilter !== 'all'
                  ? 'Try adjusting your search keywords or filter criteria.'
                  : 'Start organizing your workflow by creating the first task.'
              }
              actionLabel={search || statusFilter !== 'all' || assigneeFilter !== 'all' ? 'Clear Filters' : 'Create Task'}
              onAction={
                search || statusFilter !== 'all' || assigneeFilter !== 'all'
                  ? handleResetFilters
                  : onOpenCreateTask
              }
            />
          ) : (
            <div>
              {/* Mobile Tab Switcher */}
              <div className="flex md:hidden bg-slate-100 p-1 rounded-xl mb-4 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setActiveMobileTab('all')}
                  className={`flex-1 py-1.5 rounded-lg text-center transition ${
                    activeMobileTab === 'all' ? 'bg-white shadow-xs text-slate-900 font-semibold' : 'text-slate-600'
                  }`}
                >
                  All ({tasks.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMobileTab('todo')}
                  className={`flex-1 py-1.5 rounded-lg text-center transition ${
                    activeMobileTab === 'todo' ? 'bg-white shadow-xs text-slate-900 font-semibold' : 'text-slate-600'
                  }`}
                >
                  To Do ({todoTasks.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMobileTab('in_progress')}
                  className={`flex-1 py-1.5 rounded-lg text-center transition ${
                    activeMobileTab === 'in_progress' ? 'bg-white shadow-xs text-slate-900 font-semibold' : 'text-slate-600'
                  }`}
                >
                  In Progress ({inProgressTasks.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMobileTab('done')}
                  className={`flex-1 py-1.5 rounded-lg text-center transition ${
                    activeMobileTab === 'done' ? 'bg-white shadow-xs text-slate-900 font-semibold' : 'text-slate-600'
                  }`}
                >
                  Done ({doneTasks.length})
                </button>
              </div>

              {/* Desktop 3-Column Kanban / Mobile Tabbed Column */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {(activeMobileTab === 'all' || activeMobileTab === 'todo') && (
                  <TaskColumn
                    status="todo"
                    tasks={todoTasks}
                    onSelectTask={onSelectTask}
                    onStatusChange={handleStatusChange}
                    updatingTaskId={updatingTaskId}
                  />
                )}
                {(activeMobileTab === 'all' || activeMobileTab === 'in_progress') && (
                  <TaskColumn
                    status="in_progress"
                    tasks={inProgressTasks}
                    onSelectTask={onSelectTask}
                    onStatusChange={handleStatusChange}
                    updatingTaskId={updatingTaskId}
                  />
                )}
                {(activeMobileTab === 'all' || activeMobileTab === 'done') && (
                  <TaskColumn
                    status="done"
                    tasks={doneTasks}
                    onSelectTask={onSelectTask}
                    onStatusChange={handleStatusChange}
                    updatingTaskId={updatingTaskId}
                  />
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
