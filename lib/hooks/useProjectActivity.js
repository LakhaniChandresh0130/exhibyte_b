/**
 * Hook to fetch project activity feed
 */
import { useQuery } from '@tanstack/react-query';
import { getProjectActivity } from '../api/activity';

export function useProjectActivity(projectId) {
  return useQuery({
    queryKey: ['activity', projectId],
    queryFn: () => getProjectActivity(projectId),
    enabled: Boolean(projectId),
    staleTime: 1000 * 20, // 20 seconds
    refetchInterval: 1000 * 60, // Background poll every minute
  });
}
