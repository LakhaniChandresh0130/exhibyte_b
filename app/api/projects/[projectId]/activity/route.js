import { NextResponse } from 'next/server';
import { db } from '@/lib/mock/db';

export async function GET(request, { params }) {
  const { projectId } = params;
  const activities = db.getProjectActivity(projectId);

  return NextResponse.json({
    success: true,
    message: 'Project activity fetched successfully',
    data: activities,
  });
}
