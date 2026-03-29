'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Topic } from '@/types';
import { getEraStyle } from '@/lib/era-colors';

interface Props {
  topics: Topic[];
}

const STEP_ICONS: Record<Topic['status'], string> = {
  pending: '⏳',
  scraping: '🔍',
  uploading: '📤',
  generating: '🌀',
  ready: '✅',
  error: '❌',
};

const STEP_LABELS: Record<Topic['status'], string> = {
  pending: 'Queued',
  scraping: 'Scraping Images',
  uploading: 'Uploading Reference',
  generating: 'Generating World',
  ready: 'Ready',
  error: 'Failed',
};

export default function ProcessingTimeline({ topics }: Props) {
  return (
    <div className="space-y-3">
      <AnimatePresence>
        {topics.map((topic, i) => {
          const era = getEraStyle(topic.era);
          const isActive = topic.status === 'generating' || topic.status === 'scraping' || topic.status === 'uploading';
          const thumbnailSrc = topic.thumbnail_url || topic.reference_images?.[0];

          return (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                topic.status === 'ready'
                  ? `${era.border} bg-[#111118]`
                  : topic.status === 'error'
                  ? 'border-red-500/20 bg-red-500/5'
                  : 'border-white/5 bg-[#111118]'
              }`}
            >
              {/* Status icon */}
              <div className={`text-xl flex-shrink-0 mt-0.5 ${isActive ? 'animate-pulse' : ''}`}>
                {STEP_ICONS[topic.status]}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-[#f0f0f5] font-medium text-sm truncate">{topic.topic}</h3>
                  <span className={`text-xs flex-shrink-0 ${era.label}`}>{topic.era}</span>
                </div>
                <p className={`text-xs mt-0.5 ${
                  topic.status === 'error' ? 'text-red-400' : 'text-[#8888aa]'
                }`}>
                  {topic.status === 'error' ? (topic.error_message || 'Generation failed') : STEP_LABELS[topic.status]}
                </p>

                {/* Reference images preview */}
                {topic.reference_images.length > 0 && topic.status !== 'ready' && (
                  <div className="flex gap-1 mt-2">
                    {topic.reference_images.slice(0, 4).map((img, j) => (
                      <img
                        key={j}
                        src={img}
                        alt=""
                        className="w-10 h-8 rounded object-cover opacity-50"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnail or spinner */}
              <div className="flex-shrink-0">
                {thumbnailSrc && topic.status === 'ready' ? (
                  <motion.img
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    src={thumbnailSrc}
                    alt=""
                    className="w-16 h-12 rounded object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                ) : isActive ? (
                  <div className="w-16 h-12 rounded bg-white/5 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white/20 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                  </div>
                ) : null}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
