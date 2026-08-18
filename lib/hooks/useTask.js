/**
 * Hook to fetch single task details (including embedded comments)
 */
import { useQuery } from '@tanstack/react-query';
import { getTask } from '../api/tasks';

export function useTask(projectId, taskId) {
  return useQuery({
    queryKey: ['task', projectId, taskId],
    queryFn: () => getTask(projectId, taskId),
    enabled: Boolean(projectId && taskId),
    staleTime: 1000 * 30,
  });
}
