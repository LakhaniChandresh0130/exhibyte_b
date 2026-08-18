'use client';

import React from 'react';
import { Search, Filter, X, User } from 'lucide-react';
import { MOCK_USERS, TASK_STATUS_CONFIG } from '@/lib/types';
import { Button } from '../../ui/Button';

export function TaskFilters({
  search = '',
  onSearchChange,
  status = 'all',
  onStatusChange,
  assigneeId = 'all',
  onAssigneeChange,
  onResetFilters,
  totalResults = 0,
}) {
  const isFiltered = search.trim() !== '' || status !== 'all' || assigneeId !== 'all';

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'todo', label: TASK_STATUS_CONFIG.todo.label },
    { value: 'in_progress', label: TASK_STATUS_CONFIG.in_progress.label },
    { value: 'done', label: TASK_STATUS_CONFIG.done.label },
  ];

  const assigneeOptions = [
    { value: 'all', label: 'All Assignees' },
    { value: 'unassigned', label: 'Unassigned' },
    ...MOCK_USERS.map((u) => ({ value: u.id, label: u.name })),
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs mb-6 space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Box */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks by title or keyword..."
            className="block w-full rounded-xl border border-slate-300 pl-9 pr-8 py-2 text-sm text-slate-900 placeholder-slate-400 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50/50 hover:bg-white focus:bg-white"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Dropdowns */}
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          {/* Status Filter */}
          <div className="relative min-w-[140px] flex-1 sm:flex-none">
            <select
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer pr-8"
            >
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
              <Filter className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Assignee Filter */}
          <div className="relative min-w-[140px] flex-1 sm:flex-none">
            <select
              value={assigneeId}
              onChange={(e) => onAssigneeChange(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer pr-8"
            >
              {assigneeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
              <User className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Reset Filters */}
          {isFiltered && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onResetFilters}
              icon={X}
              className="text-xs text-slate-500 hover:text-slate-700 px-2 shrink-0"
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Result Indicator when filtered */}
      {isFiltered && (
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>
            Showing <strong>{totalResults}</strong> matching tasks
          </span>
          <span className="text-[11px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md font-medium">
            Active filters applied
          </span>
        </div>
      )}
    </div>
  );
}
