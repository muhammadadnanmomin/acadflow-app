import { NextRequest, NextResponse } from 'next/server';
import { getAllResources, saveResource, deleteResource } from '@/lib/resources';
import { Resource } from '@/lib/types';
import { generateId } from '@/lib/utils';

function isAuthenticated(request: NextRequest): boolean {
  const token = request.cookies.get('admin_token')?.value;
  const expected = Buffer.from(process.env.ADMIN_PASSWORD || 'acadflow2026').toString('base64');
  return token === expected;
}

export async function GET(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json(getAllResources());
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();
    const resource: Resource = {
      id: data.id || generateId(),
      title: data.title,
      description: data.description || '',
      fileUrl: data.fileUrl || '',
      fileType: data.fileType || 'pdf',
      category: data.category || '',
      downloadCount: data.downloadCount || 0,
      createdAt: data.createdAt || new Date().toISOString(),
    };
    saveResource(resource);
    return NextResponse.json(resource, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await request.json();
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    deleteResource(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
