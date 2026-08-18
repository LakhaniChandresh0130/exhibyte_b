/**
 * Hook to create a new task
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { createTask } from '../api/tasks';

export function useCreateTask(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskData) => createTask(projectId, taskData),
    onSuccess: (newTask) => {
      toast.success('Task created successfully!');
      // Invalidate project task lists and activity feed
      queryClient.invalidateQueries({ queryKey: ['tasks', projectId] });
      queryClient.invalidateQueries({ queryKey: ['activity', projectId] });
    },
    onError: (err) => {
      const message = err?.message || 'Failed to create task.';
      toast.error(message);
    },
  });
}
