export type EraKey = 'ancient' | 'medieval' | 'earlymodern' | 'modern' | 'contemporary';

export interface EraStyle {
  dot: string;
  glow: string;
  border: string;
  label: string;
  hex: string;
}

const ERA_STYLES: Record<EraKey, EraStyle> = {
  ancient: {
    dot: 'bg-amber-500',
    glow: 'shadow-amber-500/20',
    border: 'border-amber-500/30',
    label: 'text-amber-400',
    hex: '#f59e0b',
  },
  medieval: {
    dot: 'bg-violet-500',
    glow: 'shadow-violet-500/20',
    border: 'border-violet-500/30',
    label: 'text-violet-400',
    hex: '#8b5cf6',
  },
  earlymodern: {
    dot: 'bg-emerald-500',
    glow: 'shadow-emerald-500/20',
    border: 'border-emerald-500/30',
    label: 'text-emerald-400',
    hex: '#10b981',
  },
  modern: {
    dot: 'bg-blue-500',
    glow: 'shadow-blue-500/20',
    border: 'border-blue-500/30',
    label: 'text-blue-400',
    hex: '#3b82f6',
  },
  contemporary: {
    dot: 'bg-red-500',
    glow: 'shadow-red-500/20',
    border: 'border-red-500/30',
    label: 'text-red-400',
    hex: '#ef4444',
  },
};

export function getEraKey(era: string): EraKey {
  const lower = era.toLowerCase();

  // Check for century/year indicators
  const bcMatch = lower.match(/(\d+)\s*bc/);
  const adMatch = lower.match(/(\d+)\s*(ad|ce)?/);
  const centuryMatch = lower.match(/(\d+)(st|nd|rd|th)\s*century/);

  let year: number | null = null;

  if (bcMatch) {
    year = -parseInt(bcMatch[1]);
  } else if (centuryMatch) {
    const century = parseInt(centuryMatch[1]);
    // Approximate: "5th century" → 450
    year = century * 100 - 50;
    if (lower.includes('bc')) year = -year;
  } else if (adMatch && adMatch[0].length > 0) {
    year = parseInt(adMatch[1]);
  }

  // Keyword fallbacks
  if (lower.includes('ancient') || lower.includes('classical') || lower.includes('roman') || lower.includes('greek') || lower.includes('egyptian') || lower.includes('bc')) {
    return 'ancient';
  }
  if (lower.includes('medieval') || lower.includes('middle ages') || lower.includes('feudal') || lower.includes('byzantine')) {
    return 'medieval';
  }
  if (lower.includes('renaissance') || lower.includes('colonial') || lower.includes('revolution') && !lower.includes('industrial')) {
    return 'earlymodern';
  }
  if (lower.includes('world war') || lower.includes('civil war') || lower.includes('industrial') || lower.includes('19th') || lower.includes('18th')) {
    return 'modern';
  }
  if (lower.includes('cold war') || lower.includes('20th century') || lower.includes('21st') || lower.includes('modern')) {
    return 'contemporary';
  }

  // Year-based fallback
  if (year !== null) {
    if (year < 500) return 'ancient';
    if (year < 1400) return 'medieval';
    if (year < 1800) return 'earlymodern';
    if (year < 1945) return 'modern';
    return 'contemporary';
  }

  return 'modern';
}

export function getEraStyle(era: string): EraStyle {
  return ERA_STYLES[getEraKey(era)];
}
