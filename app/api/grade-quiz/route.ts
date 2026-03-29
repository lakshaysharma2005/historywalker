import { NextRequest, NextResponse } from 'next/server';
import { gradeQuiz } from '@/lib/anthropic';

export async function POST(req: NextRequest) {
  try {
    const { question, expected_answer, student_answer } = await req.json();
    if (!question || !expected_answer || !student_answer) {
      return NextResponse.json({ error: 'question, expected_answer, student_answer required' }, { status: 400 });
    }
    const result = await gradeQuiz(question, expected_answer, student_answer);
    return NextResponse.json(result);
  } catch (err) {
    console.error('grade-quiz error:', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
