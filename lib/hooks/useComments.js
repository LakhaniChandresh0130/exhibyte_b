/**
 * Hook to fetch comments for a task
 */
import { useQuery } from '@tanstack/react-query';
import { getComments } from '../api/comments';

export function useComments(projectId, taskId) {
  return useQuery({
    queryKey: ['comments', projectId, taskId],
    queryFn: () => getComments(projectId, taskId),
    enabled: Boolean(projectId && taskId),
    staleTime: 1000 * 15,
  });
}
