/**
 * Hook to add a comment to a task
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { addComment } from '../api/comments';

export function useAddComment(projectId, taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentData) => addComment(projectId, taskId, commentData),
    onSuccess: (newComment) => {
      toast.success('Comment posted');
      // Invalidate comments for this task and task detail cache
      queryClient.invalidateQueries({ queryKey: ['comments', projectId, taskId] });
      queryClient.invalidateQueries({ queryKey: ['task', projectId, taskId] });
      // Invalidate project activity feed to show comment_added activity
      queryClient.invalidateQueries({ queryKey: ['activity', projectId] });
    },
    onError: (err) => {
      const message = err?.message || 'Failed to post comment.';
      toast.error(message);
    },
  });
}
