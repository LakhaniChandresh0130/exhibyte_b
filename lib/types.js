/**
 * Project and Task Management Constants, UUIDs, and Helpers
 */

export const DEFAULT_PROJECT_ID = '123e4567-e89b-12d3-a456-426614174000';

export const TASK_STATUSES = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  DONE: 'done',
};

export const TASK_STATUS_CONFIG = {
  todo: {
    label: 'To Do',
    color: 'bg-slate-100 text-slate-700 border-slate-200',
    dotColor: 'bg-slate-400',
    headerBg: 'bg-slate-50 border-slate-200',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  in_progress: {
    label: 'In Progress',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    dotColor: 'bg-blue-500',
    headerBg: 'bg-blue-50/50 border-blue-100',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  done: {
    label: 'Done',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotColor: 'bg-emerald-500',
    headerBg: 'bg-emerald-50/50 border-emerald-100',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

export const USER_ROLES = {
  OWNER: 'owner',
  ADMIN: 'admin',
  MEMBER: 'member',
  VIEWER: 'viewer',
};

export const ROLE_PERMISSIONS = {
  owner: { canCreateTask: true, canEditTask: true, canComment: true, canChangeStatus: true },
  admin: { canCreateTask: true, canEditTask: true, canComment: true, canChangeStatus: true },
  member: { canCreateTask: false, canEditTask: true, canComment: true, canChangeStatus: true },
  viewer: { canCreateTask: false, canEditTask: false, canComment: false, canChangeStatus: false },
};

export const MOCK_USERS = [
  {
    id: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
    name: 'Alex Chen',
    email: 'alex@company.com',
    role: 'owner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    color: 'bg-indigo-500',
  },
  {
    id: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    name: 'Sarah Jenkins',
    email: 'sarah@company.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    color: 'bg-purple-500',
  },
  {
    id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
    name: 'Marcus Brody',
    email: 'marcus@company.com',
    role: 'member',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    color: 'bg-amber-500',
  },
  {
    id: '6ba7b811-9dad-11d1-80b4-00c04fd430c8',
    name: 'Elena Rostova',
    email: 'elena@company.com',
    role: 'viewer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    color: 'bg-emerald-500',
  },
];
