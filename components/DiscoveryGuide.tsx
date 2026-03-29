'use client';

import { motion } from 'framer-motion';
import { useAppState } from '@/lib/state';
import { Topic } from '@/types';

interface Props {
  topic: Topic;
}

export default function DiscoveryGuide({ topic }: Props) {
  const { dispatch } = useAppState();

  const toggle = (index: number) => {
    dispatch({ type: 'TOGGLE_OBJECTIVE', topicId: topic.id, index });
  };

  const completed = topic.completed_objectives || [];

  return (
    <div className="space-y-2">
      {topic.discovery_guide.map((item, i) => {
        const done = completed.includes(i);
        return (
          <motion.button
            key={i}
            onClick={() => toggle(i)}
            className={`w-full flex items-start gap-3 p-3 rounded-lg border text-left transition-all ${
              done
                ? 'border-emerald-500/30 bg-emerald-500/10'
                : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'
            }`}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`mt-0.5 w-4 h-4 flex-shrink-0 rounded border flex items-center justify-center transition-colors ${
              done ? 'bg-emerald-500 border-emerald-500' : 'border-white/20'
            }`}>
              {done && (
                <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <polyline points="2,6 5,9 10,3" />
                </svg>
              )}
            </div>
            <span className={`text-xs leading-relaxed ${done ? 'text-emerald-300 line-through opacity-70' : 'text-[#8888aa]'}`}>
              {item}
            </span>
          </motion.button>
        );
      })}
      <p className="text-xs text-white/20 text-center pt-1">
        {completed.length}/{topic.discovery_guide.length} discovered
      </p>
    </div>
  );
}
