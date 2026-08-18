import { NextResponse } from 'next/server';
import { db } from '@/lib/mock/db';

export async function GET(request, { params }) {
  const { projectId, taskId } = params;
  const activities = db.getTaskActivity(projectId, taskId);

  return NextResponse.json({
    success: true,
    message: 'Task activity fetched successfully',
    data: activities,
  });
}
