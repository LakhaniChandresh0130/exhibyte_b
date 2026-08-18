/**
 * Activity API endpoints
 */
import { apiClient } from './client';

/**
 * Get project-level recent activity feed (last 50 records)
 * @param {string} projectId
 */
export async function getProjectActivity(projectId) {
  return apiClient(`/api/projects/${projectId}/activity`, {
    method: 'GET',
  });
}

/**
 * Get activity history for a specific task
 * @param {string} projectId
 * @param {string} taskId
 */
export async function getTaskActivity(projectId, taskId) {
  return apiClient(`/api/projects/${projectId}/tasks/${taskId}/activity`, {
    method: 'GET',
  });
}
