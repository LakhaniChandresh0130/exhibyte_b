/**
 * Optimistic Update + Rollback Hook for Task Status
 * Follows TanStack React Query v5 mutation lifecycle
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { updateTask } from '../api/tasks';

export function useUpdateTaskStatus(projectId) {
  const queryClient = useQueryClient();
  const tasksKey = ['tasks', projectId];

  return useMutation({
    mutationFn: ({ taskId, status }) =>
      updateTask(projectId, taskId, { status }),

    // 1. Optimistically update the cache before the request resolves
    onMutate: async ({ taskId, status }) => {
      // Cancel any outgoing refetches to prevent overwriting optimistic state
      await queryClient.cancelQueries({ queryKey: tasksKey });

      // Snapshot the previous data for rollback
      const previousTasksData = queryClient.getQueryData(tasksKey);

      // Optimistically update the cache
      queryClient.setQueryData(tasksKey, (old) => {
        if (!old) return old;
        if (Array.isArray(old)) {
          return old.map((t) => (t.id === taskId ? { ...t, status } : t));
        }
        if (old.tasks && Array.isArray(old.tasks)) {
          return {
            ...old,
            tasks: old.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
          };
        }
        return old;
      });

      // Also optimistically update single task cache if drawer/detail is open
      const singleTaskKey = ['task', projectId, taskId];
      const previousSingleTask = queryClient.getQueryData(singleTaskKey);
      if (previousSingleTask) {
        queryClient.setQueryData(singleTaskKey, (old) => (old ? { ...old, status } : old));
      }

      return { previousTasksData, previousSingleTask };
    },

    // 2. Roll back on failure and display toast error
    onError: (err, variables, context) => {
      if (context?.previousTasksData) {
        queryClient.setQueryData(tasksKey, context.previousTasksData);
      }
      if (context?.previousSingleTask) {
        queryClient.setQueryData(['task', projectId, variables.taskId], context.previousSingleTask);
      }
      
      const message = err?.message || 'Could not update task status — reverted.';
      toast.error(message);
    },

    // 3. Always resync with server truth afterward
    // (Picks up server-generated activity log entry & verified state)
    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: tasksKey });
      queryClient.invalidateQueries({ queryKey: ['activity', projectId] });
      if (variables?.taskId) {
        queryClient.invalidateQueries({ queryKey: ['task', projectId, variables.taskId] });
      }
    },
  });
}
