'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Topic } from '@/types';
import { getEraStyle } from '@/lib/era-colors';
import { useAppState } from '@/lib/state';

interface Props {
  topic: Topic;
  index: number;
}

const STATUS_LABELS: Record<Topic['status'], string> = {
  pending: 'Queued',
  scraping: 'Scraping Images',
  uploading: 'Uploading',
  generating: 'Generating',
  ready: 'Ready',
  error: 'Error',
};

export default function TopicCard({ topic, index }: Props) {
  const router = useRouter();
  const { dispatch } = useAppState();
  const era = getEraStyle(topic.era);

  const handleExplore = () => {
    dispatch({ type: 'SET_CURRENT_TOPIC', topicId: topic.id });
    router.push(`/explore/${topic.id}`);
  };

  const thumbnailSrc = topic.thumbnail_url || topic.reference_images?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={`relative flex flex-col rounded-xl overflow-hidden border bg-[#111118] cursor-pointer group ${era.border} hover:${era.glow} hover:shadow-lg transition-shadow`}
      onClick={topic.status === 'ready' ? handleExplore : undefined}
    >
      {/* Thumbnail */}
      <div className="relative h-44 w-full bg-[#0d0d14] overflow-hidden">
        {thumbnailSrc ? (
          <img
            src={thumbnailSrc}
            alt={topic.topic}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <GlobeIcon className="w-12 h-12 text-white/10" spinning={topic.status === 'generating'} />
          </div>
        )}

        {/* Status badge */}
        <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium ${
          topic.status === 'ready' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
          topic.status === 'error' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
          'bg-white/10 text-white/50 border border-white/10'
        }`}>
          {STATUS_LABELS[topic.status]}
        </div>

        {/* Visited badge */}
        {topic.visited && (
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white/60 border border-white/10 backdrop-blur-sm">
            Visited
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div className="flex items-start gap-2">
          <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${era.dot}`} />
          <div>
            <h3 className="text-[#f0f0f5] font-semibold text-base leading-tight">{topic.topic}</h3>
            <p className={`text-xs mt-0.5 font-medium ${era.label}`}>{topic.era}</p>
          </div>
        </div>

        <p className="text-[#8888aa] text-sm leading-relaxed line-clamp-3">{topic.description}</p>

        {/* Learning points */}
        <ul className="space-y-1">
          {topic.learning_points.slice(0, 3).map((pt, i) => (
            <li key={i} className="flex items-start gap-1.5 text-xs text-[#8888aa]">
              <span className="mt-0.5 text-white/20">•</span>
              <span className="line-clamp-1">{pt}</span>
            </li>
          ))}
        </ul>

        {/* Reference images row */}
        {topic.reference_images.length > 0 && (
          <div className="flex gap-1.5">
            <span className="text-xs text-white/30 self-center">📷</span>
            {topic.reference_images.slice(0, 3).map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className="w-10 h-10 rounded object-cover opacity-60 hover:opacity-100 transition-opacity"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            ))}
            {topic.reference_images.length > 3 && (
              <span className="text-xs text-white/30 self-center">+{topic.reference_images.length - 3}</span>
            )}
          </div>
        )}

        {/* Action button */}
        {topic.status === 'ready' && (
          <button
            onClick={handleExplore}
            className={`mt-auto w-full py-2 rounded-lg text-sm font-medium transition-colors border ${era.border} ${era.label} hover:bg-white/5`}
          >
            Explore World →
          </button>
        )}

        {topic.status === 'error' && (
          <p className="text-xs text-red-400 mt-auto">{topic.error_message || 'Generation failed'}</p>
        )}

        {/* Quiz score */}
        {topic.quiz_score !== undefined && (
          <div className="flex items-center gap-1.5 text-xs text-white/40">
            <span>Quiz:</span>
            <span className={topic.quiz_score >= 70 ? 'text-emerald-400' : 'text-amber-400'}>
              {topic.quiz_score}%
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function GlobeIcon({ className, spinning }: { className?: string; spinning?: boolean }) {
  return (
    <svg className={`${className} ${spinning ? 'animate-spin' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
