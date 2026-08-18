import { NextResponse } from 'next/server';
import { db } from '@/lib/mock/db';

export async function POST(request) {
  try {
    const body = await request.json();
    const project = db.getProject(body.id || '123e4567-e89b-12d3-a456-426614174000');
    return NextResponse.json({
      success: true,
      message: 'Project created successfully',
      data: { ...project, name: body.name || project.name, description: body.description || project.description },
    }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, message: err?.message || 'Failed' }, { status: 500 });
  }
}
