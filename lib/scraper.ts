import * as cheerio from 'cheerio';

const HEADERS = {
  'User-Agent': 'HistoryWalker/1.0 (educational hackathon project)',
  Accept: 'text/html,application/xhtml+xml',
};

async function fetchHtml(url: string): Promise<string> {
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

function extractWikimediaImages(html: string): string[] {
  const $ = cheerio.load(html);
  const urls: string[] = [];

  // MediaSearch results use .sdms-image-result and similar selectors
  $('img').each((_, el) => {
    const src = $(el).attr('src') || $(el).attr('data-src') || '';
    if (
      src &&
      (src.includes('upload.wikimedia.org') || src.includes('commons.wikimedia.org')) &&
      !src.includes('20px') &&
      !src.includes('30px') &&
      !src.includes('40px') &&
      !src.includes('50px') &&
      !src.includes('thumb/') === false // we want thumbs that are large
    ) {
      // Upgrade thumbnail to larger version
      const upgraded = upgradeThumbnail(src);
      if (upgraded) urls.push(upgraded);
    }
  });

  // Also check anchor hrefs for direct image links
  $('a').each((_, el) => {
    const href = $(el).attr('href') || '';
    if (href.includes('upload.wikimedia.org') && /\.(jpg|jpeg|png|webp)/i.test(href)) {
      urls.push(href);
    }
  });

  return Array.from(new Set(urls));
}

function upgradeThumbnail(url: string): string | null {
  // Convert thumb URL to larger size
  // e.g. .../thumb/a/ab/File.jpg/200px-File.jpg -> .../thumb/a/ab/File.jpg/800px-File.jpg
  const thumbMatch = url.match(/^(.*\/thumb\/.*\/)\d+px-(.+)$/);
  if (thumbMatch) {
    return `${thumbMatch[1]}800px-${thumbMatch[2]}`;
  }
  // Already a full-size URL
  if (url.includes('upload.wikimedia.org') && !url.includes('/thumb/')) {
    return url;
  }
  return url.startsWith('//') ? `https:${url}` : url;
}

async function scrapeWikimediaSearch(query: string): Promise<string[]> {
  const url = `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(query)}&title=Special%3AMediaSearch&type=image&limit=10`;
  try {
    const html = await fetchHtml(url);
    const images = extractWikimediaImages(html);
    return images.slice(0, 5);
  } catch {
    return [];
  }
}

async function scrapeWikipediaImages(topic: string): Promise<string[]> {
  try {
    // Use Wikipedia API to get page images
    const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(topic)}&prop=images&imlimit=10&format=json&origin=*`;
    const res = await fetch(apiUrl, { headers: HEADERS, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];

    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {}) as Array<{ images?: Array<{ title: string }> }>;
    const imageNames: string[] = [];

    for (const page of pages) {
      for (const img of (page.images || []).slice(0, 5)) {
        if (img.title && /\.(jpg|jpeg|png)/i.test(img.title) && !img.title.includes('icon') && !img.title.includes('logo')) {
          imageNames.push(img.title.replace('File:', ''));
        }
      }
    }

    // Get actual URLs
    const urls: string[] = [];
    for (const name of imageNames.slice(0, 3)) {
      try {
        const infoUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(name)}&prop=imageinfo&iiprop=url&format=json&origin=*`;
        const infoRes = await fetch(infoUrl, { headers: HEADERS, signal: AbortSignal.timeout(5000) });
        const infoData = await infoRes.json();
        const pages2 = Object.values(infoData?.query?.pages || {}) as Array<{ imageinfo?: Array<{ url: string }> }>;
        for (const p of pages2) {
          const imgUrl = p.imageinfo?.[0]?.url;
          if (imgUrl) urls.push(imgUrl);
        }
      } catch {
        // skip
      }
    }

    return urls;
  } catch {
    return [];
  }
}

export async function scrapeImagesForTopic(
  queries: string[],
  topicName: string
): Promise<{ images: string[]; selected?: string }> {
  const allImages: string[] = [];

  // Try all 3 queries in parallel
  const results = await Promise.allSettled(queries.map(q => scrapeWikimediaSearch(q)));

  for (const result of results) {
    if (result.status === 'fulfilled') {
      allImages.push(...result.value);
    }
  }

  // Fallback: Wikipedia article images
  if (allImages.length < 2) {
    const wikiImages = await scrapeWikipediaImages(topicName);
    allImages.push(...wikiImages);
  }

  const unique = Array.from(new Set(allImages)).slice(0, 5);
  return {
    images: unique,
    selected: unique[0],
  };
}
