'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Lock } from 'lucide-react';
import { Button } from '../../ui/Button';
import { useRoleSimulator } from '../../providers/RoleSimulatorProvider';
import { useAddComment } from '@/lib/hooks/useAddComment';

const commentSchema = z.object({
  body: z
    .string()
    .min(1, 'Comment cannot be empty')
    .max(500, 'Comment cannot exceed 500 characters'),
});

export function CommentForm({
  projectId,
  taskId,
}) {
  const { permissions, currentUser } = useRoleSimulator();
  const addCommentMutation = useAddComment(projectId, taskId);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      body: '',
    },
  });

  const bodyValue = watch('body', '');
  const canComment = permissions.canComment;

  const onSubmit = (values) => {
    if (!canComment) return;

    addCommentMutation.mutate(
      {
        body: values.body.trim(),
        actor: currentUser,
      },
      {
        onSuccess: () => {
          reset();
        },
      }
    );
  };

  return (
    <div className="pt-4 border-t border-slate-100">
      {!canComment ? (
        <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-800 text-xs">
          <Lock className="w-4 h-4 shrink-0 text-amber-600" />
          <span>You are currently in <strong>Viewer</strong> mode. Commenting is restricted to members and admins.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
          <div className="relative">
            <textarea
              {...register('body')}
              rows={2}
              placeholder="Write a comment or update..."
              disabled={addCommentMutation.isPending}
              className={`block w-full rounded-xl border bg-white px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-slate-50 ${
                errors.body ? 'border-rose-300' : 'border-slate-200'
              }`}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400">
              {bodyValue.length}/500 characters
            </span>

            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={addCommentMutation.isPending}
              disabled={!bodyValue.trim() || addCommentMutation.isPending}
              icon={Send}
              className="text-xs font-semibold"
            >
              {addCommentMutation.isPending ? 'Posting...' : 'Post Comment'}
            </Button>
          </div>

          {errors.body && (
            <p className="text-[11px] text-rose-600 font-medium">{errors.body.message}</p>
          )}
        </form>
      )}
    </div>
  );
}
