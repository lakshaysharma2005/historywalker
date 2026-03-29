import Anthropic from '@anthropic-ai/sdk';
import { Topic } from '@/types';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

const MODEL = 'claude-sonnet-4-5-20251001';

export async function parseSyllabus(text: string): Promise<Topic[]> {
  const msg = await client.messages.create({
    model: MODEL,
    max_tokens: 8192,
    system: `You are analyzing a course syllabus. Extract every distinct historical event, place, era, or concept that would benefit from visual/spatial 3D exploration. For each item return a JSON array of objects with these exact fields:

{
  "topic": "short memorable title (max 6 words)",
  "era": "time period or year range",
  "description": "2-3 sentences describing the historical context",
  "world_prompt": "A detailed cinematic prompt for generating a 3D walkable environment. Include: specific architecture styles, lighting conditions (time of day, weather), atmosphere, what people would be doing, key visual landmarks, materials and textures, scale. Make it immersive and spatially rich. Example: 'The Roman Forum at noon in 44 BC — grand marble temples with Corinthian columns, a crowded marketplace with merchants and senators in togas, the Temple of Saturn looming in the background, warm Mediterranean sunlight casting sharp shadows, stone-paved roads worn smooth by centuries of foot traffic, smoke rising from altar fires'",
  "image_search_queries": ["3 specific search queries that would find high-quality reference photos, paintings, or illustrations of this exact scene or location on Wikimedia Commons"],
  "learning_points": ["key fact 1", "key fact 2", "key fact 3"],
  "discovery_guide": [
    "Look for [specific architectural feature] — what does it tell you about [aspect of society]?",
    "Find where [type of people] would have gathered — what are they doing?",
    "Notice the [environmental detail] — how does it reflect the era?",
    "Observe [specific object or structure] — what was its purpose?",
    "Look at the scale of [building/space] — what does this say about [cultural value]?"
  ],
  "quiz": [
    { "question": "Based on what you saw in the world, what material were most buildings made of?", "answer": "expected answer" },
    { "question": "Describe one scene of daily life you observed. What does it suggest about social structure?", "answer": "open-ended" },
    { "question": "What single visual detail surprised you most about this environment?", "answer": "open-ended" }
  ]
}

Return ONLY a valid JSON array. No markdown, no explanation, no backticks. Focus on 8-15 topics maximum — pick the ones most visually rich and spatially interesting.`,
    messages: [{ role: 'user', content: `Parse this syllabus and extract historically rich topics:\n\n${text}` }],
  });

  const raw = msg.content[0].type === 'text' ? msg.content[0].text : '';
  const parsed = JSON.parse(raw);

  return parsed.map((t: Omit<Topic, 'id' | 'status' | 'reference_images' | 'visited' | 'completed_objectives'>, i: number) => ({
    ...t,
    id: `topic-${i}-${Date.now()}`,
    status: 'pending' as const,
    reference_images: [],
    visited: false,
    completed_objectives: [],
  }));
}

export async function chatWithGuide(
  message: string,
  context: { topic: string; era: string; description: string }
): Promise<string> {
  const msg = await client.messages.create({
    model: MODEL,
    max_tokens: 512,
    system: `You are a historical guide inside ${context.topic} (${context.era}). The student is exploring a 3D recreation of ${context.description} Answer their questions as if you are present in this moment in history. Be specific, vivid, and educational. Keep answers to 2-3 sentences.`,
    messages: [{ role: 'user', content: message }],
  });
  return msg.content[0].type === 'text' ? msg.content[0].text : '';
}

export async function gradeQuiz(
  question: string,
  expectedAnswer: string,
  studentAnswer: string
): Promise<{ score: number; feedback: string }> {
  if (expectedAnswer === 'open-ended') {
    const msg = await client.messages.create({
      model: MODEL,
      max_tokens: 256,
      system: `You are grading a student's open-ended reflection on a historical 3D world exploration. The student answered a question about what they observed. Grade on thoughtfulness and engagement (0-100). Be encouraging. Return JSON: { "score": number, "feedback": "1-2 sentence feedback" }. Return ONLY valid JSON.`,
      messages: [{ role: 'user', content: `Question: ${question}\nStudent answer: ${studentAnswer}` }],
    });
    const raw = msg.content[0].type === 'text' ? msg.content[0].text : '{"score":75,"feedback":"Good observation!"}';
    return JSON.parse(raw);
  } else {
    // Keyword-based grading
    const lower = studentAnswer.toLowerCase();
    const keywords = expectedAnswer.toLowerCase().split(/[\s,]+/);
    const matches = keywords.filter(k => k.length > 3 && lower.includes(k));
    const score = matches.length > 0 ? Math.min(100, (matches.length / Math.max(keywords.length, 1)) * 100) : 0;
    return {
      score: Math.round(score),
      feedback: score > 50 ? 'Correct! Good observation.' : `Look for: ${expectedAnswer}`,
    };
  }
}
