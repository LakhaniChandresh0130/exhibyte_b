/**
 * Hook to fetch paginated/filtered tasks for a project
 */
import { useQuery } from '@tanstack/react-query';
import { getTasks } from '../api/tasks';

export function useTasks(projectId, filters = {}) {
  const { status, assigneeId, search, page, limit } = filters;

  return useQuery({
    queryKey: ['tasks', projectId, { status, assigneeId, search, page, limit }],
    queryFn: () => getTasks(projectId, filters),
    enabled: Boolean(projectId),
    staleTime: 1000 * 30, // 30 seconds
  });
}
