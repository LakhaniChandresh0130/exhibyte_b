import { NextResponse } from 'next/server';
import { db } from '@/lib/mock/db';
import { MOCK_USERS } from '@/lib/types';

export async function GET(request, { params }) {
  const { projectId, taskId } = params;
  const comments = db.getComments(projectId, taskId);

  return NextResponse.json({
    success: true,
    message: 'Comments fetched successfully',
    data: comments,
  });
}

export async function POST(request, { params }) {
  const { projectId, taskId } = params;
  const role =
    request.headers.get('x-user-role') ||
    request.headers.get('X-Simulated-Role') ||
    'owner';
  const userId = request.headers.get('x-user-id');
  const forceFail = request.headers.get('X-Simulate-Failure') === 'true';

  if (forceFail) {
    return NextResponse.json(
      {
        success: false,
        message: 'Simulated API Failure: Unable to post comment.',
      },
      { status: 500 }
    );
  }

  // Permission check: viewer cannot comment
  if (role === 'viewer') {
    return NextResponse.json(
      {
        success: false,
        message: 'Forbidden: Viewer users cannot add comments.',
      },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    if (!body.body || !body.body.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: 'Comment body cannot be empty.',
        },
        { status: 400 }
      );
    }

    const actor =
      (userId ? MOCK_USERS.find((u) => u.id === userId) : null) ||
      MOCK_USERS.find((u) => u.role === role) ||
      MOCK_USERS[0];
    const newComment = db.addComment(projectId, taskId, {
      body: body.body.trim(),
      actor,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Comment added successfully',
        data: newComment,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: err?.message || 'Failed to add comment',
      },
      { status: 500 }
    );
  }
}
