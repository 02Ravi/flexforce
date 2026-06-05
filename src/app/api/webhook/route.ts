import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const payload = await request.json();

  console.log('[FlexForce Webhook] Received event:', JSON.stringify(payload, null, 2));

  return NextResponse.json({
    received: true,
    timestamp: new Date().toISOString(),
    payload,
  });
}
