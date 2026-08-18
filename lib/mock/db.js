/**
 * In-memory Mock Database for Standalone Operation & Testing
 */
import { MOCK_USERS, DEFAULT_PROJECT_ID } from '../types';

let mockProject = {
  id: DEFAULT_PROJECT_ID,
  name: 'E-Commerce Platform & Mobile App Redesign',
  key: 'EXB',
  description: 'Enterprise storefront redesign, checkout optimization, design tokens, and real-time inventory pipeline.',
  status: 'active',
  members: MOCK_USERS,
  createdAt: '2026-08-01T09:00:00.000Z',
  updatedAt: '2026-08-18T10:00:00.000Z',
};

let mockTasks = [
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a21',
    projectId: DEFAULT_PROJECT_ID,
    title: 'Implement checkout multi-step wizard & address validation',
    description: 'Build responsive 3-step checkout flow with postal code lookup, credit card validation, and order preview summary.',
    status: 'in_progress',
    assigneeId: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', // Marcus Brody
    createdById: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d', // Alex Chen
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    projectId: DEFAULT_PROJECT_ID,
    title: 'Design dark mode theme tokens & Figma components',
    description: 'Define semantic color palette tokens, high-contrast states, and export CSS custom properties to Tailwind preset.',
    status: 'done',
    assigneeId: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed', // Sarah Jenkins
    createdById: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a23',
    projectId: DEFAULT_PROJECT_ID,
    title: 'Optimize GraphQL product query & Redis cache invalidation',
    description: 'Reduce catalog payload size by 40% and implement stale-while-revalidate caching on search results endpoint.',
    status: 'in_progress',
    assigneeId: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d', // Alex Chen
    createdById: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a24',
    projectId: DEFAULT_PROJECT_ID,
    title: 'Add Stripe webhooks and Apple Pay payment sheet',
    description: 'Handle customer.subscription.updated and payment_intent.succeeded with idempotent retry queue.',
    status: 'todo',
    assigneeId: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', // Marcus Brody
    createdById: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
  },
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a25',
    projectId: DEFAULT_PROJECT_ID,
    title: 'Configure automated end-to-end Cypress test suites',
    description: 'Set up GitHub Actions CI pipeline running critical path tests for sign-up, cart addition, and guest checkout.',
    status: 'todo',
    assigneeId: null, // Unassigned
    createdById: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
  },
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a26',
    projectId: DEFAULT_PROJECT_ID,
    title: 'Audit accessibility for WCAG 2.1 AA compliance',
    description: 'Screen reader audit on navigation, keyboard trap prevention on modals, and color contrast verification.',
    status: 'done',
    assigneeId: '6ba7b811-9dad-11d1-80b4-00c04fd430c8', // Elena Rostova
    createdById: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
  },
];

let mockComments = [
  {
    id: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a31',
    projectId: DEFAULT_PROJECT_ID,
    taskId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a21',
    authorId: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    authorName: 'Sarah Jenkins',
    body: 'We should make sure postal code autocompletion has a fallback for international formats.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a32',
    projectId: DEFAULT_PROJECT_ID,
    taskId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a21',
    authorId: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
    authorName: 'Marcus Brody',
    body: 'Added the Google Maps Places API fallback! Working smoothly in sandbox testing.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
    projectId: DEFAULT_PROJECT_ID,
    taskId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a23',
    authorId: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
    authorName: 'Alex Chen',
    body: 'Benchmarking shows response time dropped from 340ms to 42ms with Redis cache enabled.',
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
];

let mockActivities = [
  {
    id: 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a41',
    projectId: DEFAULT_PROJECT_ID,
    taskId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a21',
    actorId: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
    actorName: 'Marcus Brody',
    action: 'comment_added',
    details: {
      taskTitle: 'Implement checkout multi-step wizard & address validation',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a42',
    projectId: DEFAULT_PROJECT_ID,
    taskId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    actorId: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    actorName: 'Sarah Jenkins',
    action: 'status_changed',
    details: {
      taskTitle: 'Design dark mode theme tokens & Figma components',
      from: 'in_progress',
      to: 'done',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    id: 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a43',
    projectId: DEFAULT_PROJECT_ID,
    taskId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a21',
    actorId: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    actorName: 'Sarah Jenkins',
    action: 'comment_added',
    details: {
      taskTitle: 'Implement checkout multi-step wizard & address validation',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
    projectId: DEFAULT_PROJECT_ID,
    taskId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a25',
    actorId: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
    actorName: 'Alex Chen',
    action: 'task_created',
    details: {
      taskTitle: 'Configure automated end-to-end Cypress test suites',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
  },
  {
    id: 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a45',
    projectId: DEFAULT_PROJECT_ID,
    taskId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a24',
    actorId: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    actorName: 'Sarah Jenkins',
    action: 'assignee_changed',
    details: {
      taskTitle: 'Add Stripe webhooks and Apple Pay payment sheet',
      fromName: 'Unassigned',
      toName: 'Marcus Brody',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
  },
];

function generateUUID() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Helper database functions
export const db = {
  getProject(projectId) {
    return { ...mockProject, id: projectId };
  },

  getTasks(projectId, { status, assigneeId, search, page = 1, limit = 50 } = {}) {
    let filtered = mockTasks.filter(
      (t) => t.projectId === projectId || projectId === DEFAULT_PROJECT_ID || projectId === 'proj-101'
    );

    if (status && status !== 'all') {
      filtered = filtered.filter((t) => t.status === status);
    }
    if (assigneeId && assigneeId !== 'all') {
      if (assigneeId === 'unassigned') {
        filtered = filtered.filter((t) => !t.assigneeId);
      } else {
        filtered = filtered.filter((t) => t.assigneeId === assigneeId);
      }
    }
    if (search && search.trim()) {
      const q = search.toLowerCase();
      filtered = filtered.filter((t) => t.title.toLowerCase().includes(q) || (t.description && t.description.toLowerCase().includes(q)));
    }

    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginatedTasks = filtered.slice(startIndex, startIndex + limit);

    return {
      tasks: paginatedTasks,
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / limit) || 1,
    };
  },

  getTaskById(projectId, taskId) {
    const task = mockTasks.find((t) => t.id === taskId);
    if (!task) return null;

    const comments = mockComments
      .filter((c) => c.taskId === taskId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return {
      ...task,
      comments,
    };
  },

  createTask(projectId, { title, description = '', status = 'todo', assigneeId = null, actor = MOCK_USERS[0] }) {
    const newTask = {
      id: generateUUID(),
      projectId,
      title,
      description,
      status,
      assigneeId: assigneeId || null,
      createdById: actor.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockTasks.unshift(newTask);

    db.addActivity({
      projectId,
      taskId: newTask.id,
      actorId: actor.id,
      actorName: actor.name,
      action: 'task_created',
      details: {
        taskTitle: newTask.title,
      },
    });

    return newTask;
  },

  updateTask(projectId, taskId, updates, actor = MOCK_USERS[0]) {
    const taskIndex = mockTasks.findIndex((t) => t.id === taskId);
    if (taskIndex === -1) return null;

    const oldTask = mockTasks[taskIndex];
    const updatedTask = {
      ...oldTask,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    mockTasks[taskIndex] = updatedTask;

    if (updates.status && updates.status !== oldTask.status) {
      db.addActivity({
        projectId,
        taskId,
        actorId: actor.id,
        actorName: actor.name,
        action: 'status_changed',
        details: {
          taskTitle: updatedTask.title,
          from: oldTask.status,
          to: updates.status,
        },
      });
    }

    if (updates.assigneeId !== undefined && updates.assigneeId !== oldTask.assigneeId) {
      const oldUser = MOCK_USERS.find((u) => u.id === oldTask.assigneeId);
      const newUser = MOCK_USERS.find((u) => u.id === updates.assigneeId);
      db.addActivity({
        projectId,
        taskId,
        actorId: actor.id,
        actorName: actor.name,
        action: 'assignee_changed',
        details: {
          taskTitle: updatedTask.title,
          fromName: oldUser ? oldUser.name : 'Unassigned',
          toName: newUser ? newUser.name : 'Unassigned',
        },
      });
    }

    return updatedTask;
  },

  getComments(projectId, taskId) {
    return mockComments
      .filter((c) => c.taskId === taskId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  addComment(projectId, taskId, { body, actor = MOCK_USERS[0] }) {
    const task = mockTasks.find((t) => t.id === taskId);
    const newComment = {
      id: generateUUID(),
      projectId,
      taskId,
      authorId: actor.id,
      authorName: actor.name,
      body,
      createdAt: new Date().toISOString(),
    };

    mockComments.unshift(newComment);

    db.addActivity({
      projectId,
      taskId,
      actorId: actor.id,
      actorName: actor.name,
      action: 'comment_added',
      details: {
        taskTitle: task ? task.title : 'task',
      },
    });

    return newComment;
  },

  getProjectActivity(projectId) {
    return mockActivities
      .filter((a) => a.projectId === projectId || projectId === DEFAULT_PROJECT_ID || projectId === 'proj-101')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 50);
  },

  getTaskActivity(projectId, taskId) {
    return mockActivities
      .filter((a) => a.taskId === taskId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  addActivity(activityData) {
    const activity = {
      id: generateUUID(),
      ...activityData,
      createdAt: activityData.createdAt || new Date().toISOString(),
    };
    mockActivities.unshift(activity);
    return activity;
  },
};
