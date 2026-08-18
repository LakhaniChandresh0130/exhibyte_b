'use client';

import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, User } from 'lucide-react';
import { MOCK_USERS } from '@/lib/types';
import { CommentSkeleton } from '../../ui/Skeleton';

export function CommentList({
  comments = [],
  isLoading = false,
}) {
  if (isLoading) {
    return (
      <div className="space-y-3 py-2">
        <CommentSkeleton />
        <CommentSkeleton />
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="text-center py-8 px-4 bg-slate-50/60 rounded-xl border border-dashed border-slate-200">
        <MessageSquare className="w-6 h-6 text-slate-300 mx-auto mb-2" />
        <p className="text-xs font-semibold text-slate-600">No comments on this task yet</p>
        <p className="text-[11px] text-slate-400 mt-0.5">Start the conversation below.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => {
        const author = MOCK_USERS.find((u) => u.id === comment.authorId);
        let timeAgo = '';
        try {
          timeAgo = formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true });
        } catch {
          timeAgo = 'recently';
        }

        return (
          <div
            key={comment.id}
            className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 transition hover:bg-slate-100/70"
          >
            {/* Author Avatar */}
            <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 shrink-0 ring-1 ring-slate-200">
              {author?.avatar ? (
                <img src={author.avatar} alt={comment.authorName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-indigo-500 text-white text-xs font-bold">
                  {comment.authorName ? comment.authorName.slice(0, 2).toUpperCase() : 'U'}
                </div>
              )}
            </div>

            {/* Comment Body */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-slate-800 truncate">
                  {comment.authorName}
                </span>
                <span className="text-[11px] text-slate-400 shrink-0">{timeAgo}</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                {comment.body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
