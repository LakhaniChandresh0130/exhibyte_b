import { NextResponse } from 'next/server';
import { db } from '@/lib/mock/db';
import { MOCK_USERS } from '@/lib/types';

export async function GET(request, { params }) {
  const { projectId, taskId } = params;
  const task = db.getTaskById(projectId, taskId);

  if (!task) {
    return NextResponse.json(
      {
        success: false,
        message: `Task with ID ${taskId} not found`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: 'Task fetched successfully',
    data: task,
  });
}

export async function PATCH(request, { params }) {
  const { projectId, taskId } = params;
  const role =
    request.headers.get('x-user-role') ||
    request.headers.get('X-Simulated-Role') ||
    'owner';
  const userId = request.headers.get('x-user-id');
  const forceFail = request.headers.get('X-Simulate-Failure') === 'true';

  // Force failure simulation for testing optimistic rollback
  if (forceFail) {
    return NextResponse.json(
      {
        success: false,
        message: 'Simulated API Failure: Update rejected by server (testing rollback).',
      },
      { status: 500 }
    );
  }

  // Permission check: viewer cannot modify tasks
  if (role === 'viewer') {
    return NextResponse.json(
      {
        success: false,
        message: 'Forbidden: Viewer users do not have permission to update tasks.',
      },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const actor =
      (userId ? MOCK_USERS.find((u) => u.id === userId) : null) ||
      MOCK_USERS.find((u) => u.role === role) ||
      MOCK_USERS[0];

    const updatedTask = db.updateTask(projectId, taskId, body, actor);

    if (!updatedTask) {
      return NextResponse.json(
        {
          success: false,
          message: `Task with ID ${taskId} not found`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: err?.message || 'Failed to update task',
      },
      { status: 500 }
    );
  }
}
