/**
 * Tasks API endpoints
 */
import { apiClient } from './client';

/**
 * List tasks for a project with optional filters
 * @param {string} projectId
 * @param {object} [params] - { status, assigneeId, search, page, limit }
 */
export async function getTasks(projectId, params = {}) {
  const searchParams = new URLSearchParams();

  if (params.status && params.status !== 'all') {
    searchParams.append('status', params.status);
  }
  if (params.assigneeId && params.assigneeId !== 'all') {
    searchParams.append('assigneeId', params.assigneeId);
  }
  if (params.search && params.search.trim()) {
    searchParams.append('search', params.search.trim());
  }
  if (params.page) {
    searchParams.append('page', params.page.toString());
  }
  if (params.limit) {
    searchParams.append('limit', params.limit.toString());
  }

  const query = searchParams.toString();
  const endpoint = `/api/projects/${projectId}/tasks${query ? `?${query}` : ''}`;
  return apiClient(endpoint, { method: 'GET' });
}

/**
 * Get a single task with its comments
 * @param {string} projectId
 * @param {string} taskId
 */
export async function getTask(projectId, taskId) {
  return apiClient(`/api/projects/${projectId}/tasks/${taskId}`, { method: 'GET' });
}

/**
 * Create a new task (owner/admin only)
 * @param {string} projectId
 * @param {object} taskData - { title, description?, status?, assigneeId? }
 */
export async function createTask(projectId, taskData) {
  const payload = {
    projectId,
    title: taskData.title?.trim(),
  };

  if (taskData.description && taskData.description.trim()) {
    payload.description = taskData.description.trim();
  }
  if (taskData.status) {
    payload.status = taskData.status;
  }
  // Only include assigneeId if it is a non-empty string and not 'unassigned'
  if (taskData.assigneeId && taskData.assigneeId !== 'unassigned' && taskData.assigneeId.trim()) {
    payload.assigneeId = taskData.assigneeId.trim();
  }

  return apiClient(`/api/projects/${projectId}/tasks`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/**
 * Partially update a task (status, assigneeId, title, etc.)
 * @param {string} projectId
 * @param {string} taskId
 * @param {object} updates
 */
export async function updateTask(projectId, taskId, updates) {
  const cleanUpdates = { ...updates };
  if (cleanUpdates.assigneeId === '' || cleanUpdates.assigneeId === 'unassigned') {
    cleanUpdates.assigneeId = null;
  }
  return apiClient(`/api/projects/${projectId}/tasks/${taskId}`, {
    method: 'PATCH',
    body: JSON.stringify(cleanUpdates),
  });
}
