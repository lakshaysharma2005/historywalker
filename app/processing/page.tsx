'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAppState } from '@/lib/state';
import { Topic } from '@/types';
import ProcessingTimeline from '@/components/ProcessingTimeline';

export default function ProcessingPage() {
  const router = useRouter();
  const { state, dispatch } = useAppState();
  const [phase, setPhase] = useState<'scraping' | 'generating'>('scraping');
  const [readyCount, setReadyCount] = useState(0);
  const hasStarted = useRef(false);

  const topics = state.topics;
  const canEnterGallery = readyCount >= Math.min(3, topics.length);

  useEffect(() => {
    if (topics.length === 0) {
      router.replace('/');
      return;
    }
    if (hasStarted.current) return;
    hasStarted.current = true;

    runPipeline();
  }, []); // eslint-disable-line

  async function runPipeline() {
    // Phase 1: Scrape images
    setPhase('scraping');
    dispatch({ type: 'SET_PROCESSING_STATUS', status: 'scraping' });

    // Mark all as scraping
    topics.forEach(t => {
      dispatch({ type: 'UPDATE_TOPIC', topicId: t.id, updates: { status: 'scraping' } });
    });

    try {
      const scrapeRes = await fetch('/api/scrape-images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topics }),
      });

      if (scrapeRes.ok) {
        const { updates } = await scrapeRes.json();
        (updates as Array<{ id: string; reference_images: string[]; selected_image?: string }>).forEach(u => {
          dispatch({
            type: 'UPDATE_TOPIC',
            topicId: u.id,
            updates: {
              reference_images: u.reference_images || [],
              selected_image: u.selected_image,
              status: 'pending',
            },
          });
        });
      }
    } catch {
      // If scraping fails entirely, continue with no images
      topics.forEach(t => {
        dispatch({ type: 'UPDATE_TOPIC', topicId: t.id, updates: { status: 'pending' } });
      });
    }

    // Phase 2: Generate worlds via SSE
    setPhase('generating');
    dispatch({ type: 'SET_PROCESSING_STATUS', status: 'generating' });

    // Get latest topics from state (with scraped images)
    // We need to read from a ref since state in closure might be stale
    // Instead we'll pass the current topics + updates inline
    const currentTopics = topics.map(t => ({
      ...t,
      status: 'generating' as Topic['status'],
    }));

    const params = new URLSearchParams({
      topics: encodeURIComponent(JSON.stringify(currentTopics)),
    });

    const evtSource = new EventSource(`/api/generate-worlds/stream?${params}`);

    evtSource.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);

        if (data.done) {
          evtSource.close();
          dispatch({ type: 'SET_PROCESSING_STATUS', status: 'done' });
          return;
        }

        const update: Partial<Topic> = { status: data.status };
        if (data.world_id) update.world_id = data.world_id;
        if (data.marble_url) update.marble_url = data.marble_url;
        if (data.thumbnail_url) update.thumbnail_url = data.thumbnail_url;
        if (data.error_message) update.error_message = data.error_message;

        dispatch({ type: 'UPDATE_TOPIC', topicId: data.topicId, updates: update });

        if (data.status === 'ready') {
          setReadyCount(c => c + 1);
        }
      } catch {
        // ignore parse errors
      }
    };

    evtSource.onerror = () => {
      evtSource.close();
      dispatch({ type: 'SET_PROCESSING_STATUS', status: 'done' });
    };
  }

  const readyTopics = topics.filter(t => t.status === 'ready').length;
  const totalTopics = topics.length;
  const progress = totalTopics > 0 ? (readyTopics / totalTopics) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      {/* Header */}
      <div className="border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            className="text-2xl"
          >
            🌍
          </motion.span>
          <div>
            <h1 className="text-[#f0f0f5] font-semibold">Generating Your History Worlds</h1>
            <p className="text-[#8888aa] text-sm">
              {phase === 'scraping' ? 'Finding reference images...' : `${readyTopics}/${totalTopics} worlds ready`}
            </p>
          </div>
        </div>

        {canEnterGallery && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => router.push('/dashboard')}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-white text-sm font-medium transition-colors"
          >
            Enter Gallery →
          </motion.button>
        )}
      </div>

      {/* Progress bar */}
      <div className="h-0.5 bg-white/5">
        <motion.div
          className="h-full bg-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'easeInOut' }}
        />
      </div>

      {/* Timeline */}
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        <ProcessingTimeline topics={topics} />

        {!canEnterGallery && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-center text-sm text-white/20 mt-8"
          >
            Worlds take 30–60 seconds each to generate. The gallery opens once 3 are ready.
          </motion.p>
        )}
      </div>
    </div>
  );
}
