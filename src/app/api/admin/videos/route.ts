import { NextRequest, NextResponse } from 'next/server';
import { getAllVideos, saveVideo, deleteVideo } from '@/lib/resources';
import { YouTubeVideo } from '@/lib/types';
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
  return NextResponse.json(getAllVideos());
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();
    const video: YouTubeVideo = {
      id: data.id || generateId(),
      title: data.title,
      description: data.description || '',
      videoId: data.videoId || '',
      thumbnailUrl: data.thumbnailUrl || '',
      publishedAt: data.publishedAt || new Date().toISOString(),
      duration: data.duration || '',
      isUpcoming: data.isUpcoming || false,
    };
    saveVideo(video);
    return NextResponse.json(video, { status: 201 });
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
    deleteVideo(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
