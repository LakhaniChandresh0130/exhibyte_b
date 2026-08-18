import { NextResponse } from 'next/server';
import { db } from '@/lib/mock/db';

export async function GET(request, { params }) {
  const { projectId } = params;
  const project = db.getProject(projectId);

  if (!project) {
    return NextResponse.json(
      {
        success: false,
        message: 'Project not found',
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: 'Project fetched successfully',
    data: project,
  });
}
