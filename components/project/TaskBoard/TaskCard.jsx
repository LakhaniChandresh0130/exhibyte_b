'use client';

import React from 'react';
import { MessageSquare, GripVertical, CheckCircle2, Clock, Circle } from 'lucide-react';
import { MOCK_USERS, TASK_STATUS_CONFIG } from '@/lib/types';
import { useRoleSimulator } from '../../providers/RoleSimulatorProvider';
import { Badge } from '../../ui/Badge';

export function TaskCard({
  task,
  onSelect,
  onStatusChange,
  isOptimisticUpdating = false,
}) {
  const { permissions } = useRoleSimulator();
  const assignee = MOCK_USERS.find((u) => u.id === task.assigneeId);
  const statusConfig = TASK_STATUS_CONFIG[task.status] || TASK_STATUS_CONFIG.todo;

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleQuickStatusChange = (e) => {
    e.stopPropagation();
    const newStatus = e.target.value;
    if (newStatus !== task.status) {
      onStatusChange(task.id, newStatus);
    }
  };

  return (
    <div
      draggable={permissions.canChangeStatus}
      onDragStart={handleDragStart}
      onClick={() => onSelect(task)}
      className={`group relative bg-white rounded-xl p-4 border border-slate-200 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer select-none ${
        isOptimisticUpdating ? 'opacity-70 animate-pulse ring-2 ring-indigo-400' : ''
      }`}
    >
      {/* Top row: Drag handle & Status Badge / Quick Select */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          {permissions.canChangeStatus ? (
            <div
              className="text-slate-300 group-hover:text-slate-500 cursor-grab active:cursor-grabbing p-0.5"
              title="Drag to change column"
            >
              <GripVertical className="w-3.5 h-3.5" />
            </div>
          ) : null}
          <Badge variant="default" size="xs" dotColor={statusConfig.dotColor} className={statusConfig.badgeClass}>
            {statusConfig.label}
          </Badge>
        </div>

        {/* Quick status selector (for mobile / fast keyboard accessible changes) */}
        <select
          value={task.status}
          onChange={handleQuickStatusChange}
          onClick={(e) => e.stopPropagation()}
          disabled={!permissions.canChangeStatus}
          className="text-[11px] font-medium text-slate-500 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer disabled:opacity-50"
          title="Quickly change task status"
        >
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* Task Title */}
      <h4 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors leading-snug mb-1.5">
        {task.title}
      </h4>

      {/* Task Description Preview */}
      {task.description && (
        <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* Bottom row: Assignee Avatar & Meta */}
      <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 mt-2 text-xs text-slate-500">
        {/* Assignee */}
        <div className="flex items-center gap-1.5">
          {assignee ? (
            <div className="flex items-center gap-1.5" title={`Assigned to ${assignee.name}`}>
              <div className="w-5 h-5 rounded-full overflow-hidden bg-slate-200 shrink-0">
                <img src={assignee.avatar} alt={assignee.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-[11px] font-medium text-slate-700 truncate max-w-[100px]">
                {assignee.name.split(' ')[0]}
              </span>
            </div>
          ) : (
            <span className="text-[11px] text-slate-400 italic">Unassigned</span>
          )}
        </div>

        {/* Comment Count indicator */}
        <div className="flex items-center gap-1 text-slate-400 group-hover:text-slate-600">
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="text-[11px] font-medium">
            {task.comments?.length || (task.id === 'task-1' ? 2 : task.id === 'task-3' ? 1 : 0)}
          </span>
        </div>
      </div>
    </div>
  );
}
