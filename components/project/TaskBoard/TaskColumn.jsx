'use client';

import React, { useState } from 'react';
import { TASK_STATUS_CONFIG } from '@/lib/types';
import { TaskCard } from './TaskCard';
import { useRoleSimulator } from '../../providers/RoleSimulatorProvider';

export function TaskColumn({
  status,
  tasks = [],
  onSelectTask,
  onStatusChange,
  updatingTaskId,
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const { permissions } = useRoleSimulator();
  const config = TASK_STATUS_CONFIG[status] || TASK_STATUS_CONFIG.todo;

  const handleDragOver = (e) => {
    if (!permissions.canChangeStatus) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    // Only reset if leaving column container
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e) => {
    if (!permissions.canChangeStatus) return;
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onStatusChange(taskId, status);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col rounded-2xl bg-slate-100/75 p-4 border transition-colors min-h-[450px] ${
        isDragOver
          ? 'border-indigo-400 bg-indigo-50/50 ring-2 ring-indigo-300'
          : 'border-slate-200/80'
      }`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-slate-200/70">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${config.dotColor}`} />
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">{config.label}</h3>
        </div>
        <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 rounded-full px-2 py-0.5 shadow-xs">
          {tasks.length}
        </span>
      </div>

      {/* Task Cards Container */}
      <div className="flex-1 space-y-3 overflow-y-auto pr-0.5">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onSelect={onSelectTask}
            onStatusChange={onStatusChange}
            isOptimisticUpdating={updatingTaskId === task.id}
          />
        ))}

        {tasks.length === 0 && (
          <div
            className={`h-32 border-2 border-dashed rounded-xl flex items-center justify-center text-xs font-medium transition-colors ${
              isDragOver
                ? 'border-indigo-400 text-indigo-600 bg-indigo-50/60'
                : 'border-slate-300/80 text-slate-400 bg-slate-50/50'
            }`}
          >
            {isDragOver ? 'Drop task here' : 'No tasks in this column'}
          </div>
        )}
      </div>
    </div>
  );
}
