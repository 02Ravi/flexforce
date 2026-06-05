import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { analyzeCandidate } from '@/lib/ai/analyzeCandidate';
import { buildQuestionAnswers } from '@/lib/buildQuestionAnswers';
import {
  addApplication,
  readApplications,
  sortApplications,
  updateApplication,
} from '@/lib/storage';
import { answersSubmitSchema } from '@/lib/validation';
import type { Application } from '@/lib/types';

async function fireWebhook(payload: Record<string, unknown>) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3002';
    await fetch(`${baseUrl}/api/webhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error('[webhook] Failed to fire:', error);
  }
}

export async function GET() {
  const applications = sortApplications(readApplications());
  return NextResponse.json({ applications });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = answersSubmitSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Validation failed';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const built = buildQuestionAnswers(parsed.data.answers);
    if ('error' in built) {
      return NextResponse.json({ error: built.error }, { status: 400 });
    }

    const id = uuidv4();

    const application: Application = {
      id,
      createdAt: new Date().toISOString(),
      status: 'submitted',
      followUpStatus: 'new',
      answers: built.answers,
    };

    addApplication(application);
    updateApplication(id, { status: 'analyzing' });

    try {
      const analysis = await analyzeCandidate(built.answers);
      updateApplication(id, { status: 'ready', analysis });

      fireWebhook({
        event: 'application.ready',
        applicationId: id,
        fitScore: analysis.fitScore,
        recommendation: analysis.recommendation,
        summary: analysis.summary,
      });

      return NextResponse.json({ id, status: 'ready' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Analysis failed';
      updateApplication(id, { status: 'failed', errorMessage: message });
      return NextResponse.json({ id, status: 'failed', error: message }, { status: 500 });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
