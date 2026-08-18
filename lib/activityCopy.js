/**
 * Maps activity action types and details to human-readable strings and meta
 */
import { TASK_STATUS_CONFIG } from './types';

export function formatStatusLabel(status) {
  return TASK_STATUS_CONFIG[status]?.label || status;
}

export function getActivityCopy(activity) {
  if (!activity) return '';

  const { actorName, action, details = {} } = activity;
  const taskTitle = details.taskTitle ? `"${details.taskTitle}"` : 'a task';

  switch (action) {
    case 'task_created':
      return `${actorName} created task ${taskTitle}`;

    case 'status_changed': {
      const fromLabel = formatStatusLabel(details.from);
      const toLabel = formatStatusLabel(details.to);
      return `${actorName} moved ${taskTitle} from ${fromLabel} → ${toLabel}`;
    }

    case 'assignee_changed': {
      const toAssignee = details.toName || 'unassigned';
      return `${actorName} assigned ${taskTitle} to ${toAssignee}`;
    }

    case 'comment_added':
      return `${actorName} commented on ${taskTitle}`;

    default:
      return `${actorName} performed an action on ${taskTitle}`;
  }
}

export function getActivityActionMeta(action) {
  switch (action) {
    case 'task_created':
      return {
        label: 'Task Created',
        badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        iconName: 'PlusCircle',
      };
    case 'status_changed':
      return {
        label: 'Status Changed',
        badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
        iconName: 'ArrowRightLeft',
      };
    case 'assignee_changed':
      return {
        label: 'Assignee Changed',
        badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
        iconName: 'UserCheck',
      };
    case 'comment_added':
      return {
        label: 'Comment Added',
        badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        iconName: 'MessageSquare',
      };
    default:
      return {
        label: 'Activity',
        badgeColor: 'bg-slate-50 text-slate-700 border-slate-200',
        iconName: 'Activity',
      };
  }
}
