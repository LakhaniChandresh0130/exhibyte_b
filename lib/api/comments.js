/**
 * Comments API endpoints
 */
import { apiClient } from './client';

/**
 * List comments for a task
 * @param {string} projectId
 * @param {string} taskId
 */
export async function getComments(projectId, taskId) {
  return apiClient(`/api/projects/${projectId}/tasks/${taskId}/comments`, {
    method: 'GET',
  });
}

/**
 * Add a comment to a task
 * @param {string} projectId
 * @param {string} taskId
 * @param {object} data - { body: string }
 */
export async function addComment(projectId, taskId, data) {
  return apiClient(`/api/projects/${projectId}/tasks/${taskId}/comments`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
