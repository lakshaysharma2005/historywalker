import { NextRequest, NextResponse } from 'next/server';
import { chatWithGuide } from '@/lib/anthropic';

export async function POST(req: NextRequest) {
  try {
    const { message, topicContext } = await req.json();
    if (!message || !topicContext) {
      return NextResponse.json({ error: 'message and topicContext required' }, { status: 400 });
    }
    const reply = await chatWithGuide(message, topicContext);
    return NextResponse.json({ reply });
  } catch (err) {
    console.error('chat error:', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
