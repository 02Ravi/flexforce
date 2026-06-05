import { NextRequest, NextResponse } from 'next/server';
import { getApplicationById, updateApplication } from '@/lib/storage';
import type { FollowUpStatus } from '@/lib/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const application = getApplicationById(params.id);
  if (!application) {
    return NextResponse.json({ error: 'Application not found' }, { status: 404 });
  }
  return NextResponse.json({ application });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const application = getApplicationById(params.id);
  if (!application) {
    return NextResponse.json({ error: 'Application not found' }, { status: 404 });
  }

  const body = await request.json();
  const updates: { recruiterNotes?: string; followUpStatus?: FollowUpStatus } = {};

  if (typeof body.recruiterNotes === 'string') {
    updates.recruiterNotes = body.recruiterNotes;
  }
  if (body.followUpStatus) {
    updates.followUpStatus = body.followUpStatus;
  }

  const updated = updateApplication(params.id, updates);
  return NextResponse.json({ application: updated });
}
