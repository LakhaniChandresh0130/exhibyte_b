import { apiClient } from './client';

export async function getProject(projectId) {
  return apiClient(`/api/projects/${projectId}`, { method: 'GET' });
}

export async function createProject(projectData) {
  return apiClient('/api/projects', {
    method: 'POST',
    body: JSON.stringify(projectData),
  });
}
