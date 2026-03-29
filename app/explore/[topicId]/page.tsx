'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppState } from '@/lib/state';
import WorldExplorer from '@/components/WorldExplorer';

export default function ExplorePage() {
  const router = useRouter();
  const params = useParams();
  const { state, dispatch } = useAppState();
  const topicId = params.topicId as string;

  const topic = state.topics.find(t => t.id === topicId);

  useEffect(() => {
    if (!topic) {
      if (state.topics.length === 0) {
        router.replace('/');
      } else {
        router.replace('/dashboard');
      }
      return;
    }
    dispatch({ type: 'SET_CURRENT_TOPIC', topicId });
  }, [topic, topicId]); // eslint-disable-line

  if (!topic) return null;

  return <WorldExplorer topic={topic} />;
}
