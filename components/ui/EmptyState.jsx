import React from 'react';
import { Layers, Plus } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  title = 'No tasks found',
  description = 'Get started by creating your first task for this project.',
  actionLabel,
  onAction,
  icon: Icon = Layers,
  className = '',
}) {
  return (
    <div className={`rounded-2xl border border-dashed border-slate-300 p-8 text-center flex flex-col items-center justify-center bg-slate-50/50 ${className}`}>
      <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="text-sm font-semibold text-slate-800 mb-1">{title}</h4>
      <p className="text-xs text-slate-500 max-w-xs mb-4 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction} icon={Plus}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
