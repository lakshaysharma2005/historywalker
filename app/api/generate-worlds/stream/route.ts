import { NextRequest } from 'next/server';
import { generateWorld, waitForWorld } from '@/lib/marble-api';
import { Topic } from '@/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

interface SSEEvent {
  topicId: string;
  status: Topic['status'];
  world_id?: string;
  thumbnail_url?: string;
  marble_url?: string;
  error_message?: string;
}

function encodeSSE(data: SSEEvent): string {
  return `data: ${JSON.stringify(data)}\n\n`;
}

async function processOneTopic(
  topic: Topic,
  send: (e: SSEEvent) => void
): Promise<void> {
  const emit = (status: Topic['status'], extra: Partial<SSEEvent> = {}) =>
    send({ topicId: topic.id, status, ...extra });

  try {
    emit('generating');

    // Use image URI directly if available (no need to upload to media assets for public URLs)
    const opts: Parameters<typeof generateWorld>[0] = {
      display_name: topic.topic,
      world_prompt: topic.world_prompt,
    };

    if (topic.selected_image) {
      opts.image_uri = topic.selected_image;
    }

    const operationId = await generateWorld(opts);

    const world = await waitForWorld(
      operationId,
      undefined,
      115_000
    );

    if (!world) throw new Error('No world returned from operation');

    const worldId = world.world_id;
    const marbleUrl = world.world_marble_url || `https://marble.worldlabs.ai/world/${worldId}`;
    const thumbnailUrl = world.assets?.thumbnail_url || '';

    emit('ready', { world_id: worldId, marble_url: marbleUrl, thumbnail_url: thumbnailUrl });
  } catch (err) {
    emit('error', { error_message: String(err) });
  }
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const topicsParam = url.searchParams.get('topics');

  if (!topicsParam) {
    return new Response('topics param required', { status: 400 });
  }

  let topics: Topic[];
  try {
    topics = JSON.parse(decodeURIComponent(topicsParam));
  } catch {
    return new Response('invalid topics JSON', { status: 400 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: SSEEvent) => {
        try {
          controller.enqueue(encoder.encode(encodeSSE(event)));
        } catch {
          // controller may be closed
        }
      };

      // Process in batches of 3
      const BATCH_SIZE = 3;
      for (let i = 0; i < topics.length; i += BATCH_SIZE) {
        const batch = topics.slice(i, i + BATCH_SIZE);
        await Promise.allSettled(batch.map(t => processOneTopic(t, send)));
      }

      // Signal completion
      try {
        controller.enqueue(encoder.encode('data: {"done":true}\n\n'));
        controller.close();
      } catch {
        // ignore
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
