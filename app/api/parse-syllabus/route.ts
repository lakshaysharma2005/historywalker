import { NextRequest, NextResponse } from 'next/server';
import { parseSyllabus } from '@/lib/anthropic';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'text is required' }, { status: 400 });
    }
    const topics = await parseSyllabus(text);
    return NextResponse.json({ topics });
  } catch (err) {
    console.error('parse-syllabus error:', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
