import { NextRequest, NextResponse } from 'next/server';
import { scrapeImagesForTopic } from '@/lib/scraper';
import { Topic } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { topics }: { topics: Topic[] } = await req.json();
    if (!topics || !Array.isArray(topics)) {
      return NextResponse.json({ error: 'topics array required' }, { status: 400 });
    }

    // Scrape all topics in parallel
    const results = await Promise.allSettled(
      topics.map(async (topic) => {
        const { images, selected } = await scrapeImagesForTopic(
          topic.image_search_queries,
          topic.topic
        );
        return { id: topic.id, reference_images: images, selected_image: selected };
      })
    );

    const updates = results.map((result, i) => {
      if (result.status === 'fulfilled') return result.value;
      return { id: topics[i].id, reference_images: [], selected_image: undefined };
    });

    return NextResponse.json({ updates });
  } catch (err) {
    console.error('scrape-images error:', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
