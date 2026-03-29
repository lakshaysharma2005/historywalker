'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAppState } from '@/lib/state';
import TopicCard from '@/components/TopicCard';
import { getEraKey } from '@/lib/era-colors';

const ERA_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Ancient', value: 'ancient' },
  { label: 'Medieval', value: 'medieval' },
  { label: 'Early Modern', value: 'earlymodern' },
  { label: 'Modern', value: 'modern' },
  { label: 'Contemporary', value: 'contemporary' },
];

export default function DashboardPage() {
  const router = useRouter();
  const { state } = useAppState();
  const [search, setSearch] = useState('');
  const [eraFilter, setEraFilter] = useState('all');

  const topics = state.topics;

  const filtered = useMemo(() => {
    return topics.filter(t => {
      const matchSearch = !search ||
        t.topic.toLowerCase().includes(search.toLowerCase()) ||
        t.era.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      const matchEra = eraFilter === 'all' || getEraKey(t.era) === eraFilter;
      return matchSearch && matchEra;
    });
  }, [topics, search, eraFilter]);

  const readyCount = topics.filter(t => t.status === 'ready').length;
  const visitedCount = topics.filter(t => t.visited).length;

  if (topics.length === 0) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#8888aa] mb-4">No topics found. Start by uploading a syllabus.</p>
          <button
            onClick={() => router.push('/')}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-white text-sm transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <div className="border-b border-white/5 sticky top-0 bg-[#0a0a0f]/80 backdrop-blur-md z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌍</span>
              <div>
                <h1 className="text-[#f0f0f5] font-bold text-xl">HistoryWalker</h1>
                <p className="text-[#8888aa] text-sm">
                  {readyCount} worlds ready · {visitedCount} explored
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {state.processingStatus !== 'done' && (
                <button
                  onClick={() => router.push('/processing')}
                  className="px-4 py-2 rounded-xl border border-blue-500/30 text-blue-400 text-sm hover:bg-blue-500/10 transition-colors"
                >
                  View Progress
                </button>
              )}
              <button
                onClick={() => router.push('/')}
                className="px-4 py-2 rounded-xl border border-white/10 text-[#8888aa] text-sm hover:bg-white/5 transition-colors"
              >
                New Syllabus
              </button>
            </div>
          </div>

          {/* Search + Era filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-sm">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search topics, eras..."
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-[#f0f0f5] placeholder-white/20 focus:outline-none focus:border-white/20"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {ERA_FILTERS.map(f => (
                <button
                  key={f.value}
                  onClick={() => setEraFilter(f.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    eraFilter === f.value
                      ? 'bg-white/15 text-white'
                      : 'bg-white/5 text-[#8888aa] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[#8888aa]">No topics match your filter.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {filtered.map((topic, i) => (
              <TopicCard key={topic.id} topic={topic} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
