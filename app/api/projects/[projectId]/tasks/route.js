import { NextResponse } from 'next/server';
import { db } from '@/lib/mock/db';
import { MOCK_USERS } from '@/lib/types';

export async function GET(request, { params }) {
  const { projectId } = params;
  const { searchParams } = new URL(request.url);

  const status = searchParams.get('status') || undefined;
  const assigneeId = searchParams.get('assigneeId') || undefined;
  const search = searchParams.get('search') || undefined;
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '50', 10);

  const result = db.getTasks(projectId, {
    status,
    assigneeId,
    search,
    page,
    limit,
  });

  return NextResponse.json({
    success: true,
    message: 'Tasks fetched successfully',
    data: result,
  });
}

export async function POST(request, { params }) {
  const { projectId } = params;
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
        message: 'Simulated API Failure: Server rejected task creation.',
      },
      { status: 500 }
    );
  }

  // Check role permissions: owner / admin only
  if (role === 'viewer' || role === 'member') {
    return NextResponse.json(
      {
        success: false,
        message: 'Forbidden: Only project owners and admins are permitted to create tasks.',
      },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    if (!body.title || body.title.trim().length < 3) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed: Task title must be at least 3 characters.',
        },
        { status: 400 }
      );
    }

    const actor =
      (userId ? MOCK_USERS.find((u) => u.id === userId) : null) ||
      MOCK_USERS.find((u) => u.role === role) ||
      MOCK_USERS[0];
    const newTask = db.createTask(projectId, {
      title: body.title.trim(),
      description: body.description || '',
      status: body.status || 'todo',
      assigneeId: body.assigneeId || null,
      actor,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Task created successfully',
        data: newTask,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: err?.message || 'Failed to create task',
      },
      { status: 500 }
    );
  }
}
