'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Topic } from '@/types';
import { useAppState } from '@/lib/state';
import { getEraStyle } from '@/lib/era-colors';
import DiscoveryGuide from './DiscoveryGuide';
import ReferenceImages from './ReferenceImages';
import ChatBox from './ChatBox';
import QuizModal from './QuizModal';

interface Props {
  topic: Topic;
}

export default function WorldExplorer({ topic }: Props) {
  const router = useRouter();
  const { state, dispatch } = useAppState();
  // Start in "external" mode since marble.worldlabs.ai blocks iframe embedding.
  // Users can try the iframe manually; default to the rich fallback view.
  const [viewMode, setViewMode] = useState<'fallback' | 'iframe'>('fallback');
  const [showQuiz, setShowQuiz] = useState(false);
  const era = getEraStyle(topic.era);

  const topics = state.topics;
  const currentIndex = topics.findIndex(t => t.id === topic.id);
  const prevTopic = currentIndex > 0 ? topics[currentIndex - 1] : null;
  const nextTopic = currentIndex < topics.length - 1 ? topics[currentIndex + 1] : null;

  const completedCount = (topic.completed_objectives || []).length;
  const canTakeQuiz = completedCount >= 3;

  useEffect(() => {
    dispatch({ type: 'MARK_VISITED', topicId: topic.id });
  }, [topic.id, dispatch]);

  const navigate = (t: Topic) => {
    dispatch({ type: 'SET_CURRENT_TOPIC', topicId: t.id });
    router.push(`/explore/${t.id}`);
  };

  return (
    <div className="h-screen bg-[#0a0a0f] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 h-12 border-b border-white/5 flex items-center px-4 gap-4">
        <button
          onClick={() => router.push('/dashboard')}
          className="text-[#8888aa] hover:text-white text-sm transition-colors"
        >
          ← Dashboard
        </button>
        <div className="flex-1 flex items-center gap-3">
          <h1 className="text-[#f0f0f5] font-semibold text-sm">{topic.topic}</h1>
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${era.dot}`} />
            <span className={`text-xs ${era.label}`}>{topic.era}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* View mode toggle */}
          {topic.marble_url && (
            <div className="flex items-center gap-1 bg-white/5 rounded-lg p-0.5">
              <button
                onClick={() => setViewMode('fallback')}
                className={`px-2.5 py-1 rounded text-xs transition-colors ${viewMode === 'fallback' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white'}`}
              >
                Guide
              </button>
              <button
                onClick={() => setViewMode('iframe')}
                className={`px-2.5 py-1 rounded text-xs transition-colors ${viewMode === 'iframe' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white'}`}
              >
                3D Embed
              </button>
            </div>
          )}
          {prevTopic && (
            <button onClick={() => navigate(prevTopic)} className="text-xs text-[#8888aa] hover:text-white px-2 py-1 rounded border border-white/5 hover:border-white/15 transition-colors">
              ← Prev
            </button>
          )}
          {nextTopic && (
            <button onClick={() => navigate(nextTopic)} className="text-xs text-[#8888aa] hover:text-white px-2 py-1 rounded border border-white/5 hover:border-white/15 transition-colors">
              Next →
            </button>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">

        {/* Left panel */}
        <div className="flex-1 relative bg-[#0d0d14] overflow-hidden">

          {/* IFRAME MODE */}
          {viewMode === 'iframe' && topic.marble_url ? (
            <div className="w-full h-full flex flex-col">
              <iframe
                src={topic.marble_url}
                className="w-full flex-1 border-0"
                allow="fullscreen"
              />
              <div className="flex-shrink-0 flex items-center justify-between px-4 py-2 border-t border-white/5 bg-[#0a0a0f]">
                <p className="text-xs text-white/30">If the world appears blank, the site may block embedding.</p>
                <div className="flex gap-2">
                  <button onClick={() => setViewMode('fallback')} className="text-xs text-white/40 hover:text-white transition-colors">
                    ← Back to Guide
                  </button>
                  <a href={topic.marble_url} target="_blank" rel="noopener noreferrer"
                    className={`text-xs px-3 py-1 rounded-lg border ${era.border} ${era.label} hover:bg-white/5 transition-colors`}>
                    Open Full Screen ↗
                  </a>
                </div>
              </div>
            </div>

          ) : (
            /* FALLBACK / DEFAULT MODE */
            <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">

              {/* Hero image — best reference image as background */}
              {topic.reference_images[0] && (
                <div className="relative w-full max-w-2xl rounded-2xl overflow-hidden" style={{ aspectRatio: '16/7' }}>
                  <img
                    src={topic.reference_images[0]}
                    alt={topic.topic}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white/40 text-xs">Historical reference image</p>
                  </div>
                </div>
              )}

              <div className="text-center max-w-lg">
                <h2 className="text-[#f0f0f5] text-2xl font-bold mb-2">{topic.topic}</h2>
                <p className="text-[#8888aa] text-sm leading-relaxed mb-6">{topic.description}</p>

                {topic.marble_url ? (
                  <div className="flex gap-3 justify-center">
                    <a
                      href={topic.marble_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border ${era.border} ${era.label} hover:bg-white/5 font-medium transition-colors`}
                    >
                      <span>Open 3D World</span>
                      <span>↗</span>
                    </a>
                    <button
                      onClick={() => setViewMode('iframe')}
                      className="px-6 py-3 rounded-xl border border-white/10 text-white/40 hover:text-white hover:border-white/20 text-sm transition-colors"
                    >
                      Try Embed
                    </button>
                  </div>
                ) : (
                  <p className="text-white/20 text-sm">This world is still generating.</p>
                )}
              </div>

              {/* Additional reference images row */}
              {topic.reference_images.length > 1 && (
                <div className="flex gap-2 max-w-2xl w-full overflow-x-auto pb-1">
                  {topic.reference_images.slice(1).map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt=""
                      className="h-16 w-24 flex-shrink-0 rounded-lg object-cover opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar — 35% */}
        <div className="w-[35%] max-w-sm flex-shrink-0 border-l border-white/5 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-5">

            <section>
              <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                Discovery Guide
              </h2>
              <DiscoveryGuide topic={topic} />
            </section>

            {topic.reference_images.length > 0 && (
              <section>
                <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                  Reference Images
                </h2>
                <ReferenceImages images={topic.reference_images} topicName={topic.topic} />
              </section>
            )}

            <section>
              <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                Learning Points
              </h2>
              <ul className="space-y-2">
                {topic.learning_points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#8888aa]">
                    <span className={`mt-0.5 ${era.label} flex-shrink-0`}>•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                Ask About This Scene
              </h2>
              <ChatBox topic={topic} />
            </section>
          </div>

          {/* Footer: Quiz button */}
          <div className="flex-shrink-0 p-4 border-t border-white/5">
            {canTakeQuiz ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowQuiz(true)}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
              >
                Take Quiz →
              </motion.button>
            ) : (
              <div className="text-center">
                <p className="text-xs text-white/30 mb-1">
                  Check {3 - completedCount} more discovery objectives to unlock the quiz
                </p>
                <div className="flex gap-1 justify-center">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className={`h-1 w-8 rounded-full ${i < completedCount ? 'bg-blue-500' : 'bg-white/10'}`} />
                  ))}
                </div>
              </div>
            )}
            {topic.quiz_score !== undefined && (
              <p className="text-xs text-center text-white/30 mt-2">
                Last score: <span className={topic.quiz_score >= 70 ? 'text-emerald-400' : 'text-amber-400'}>{topic.quiz_score}%</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {showQuiz && <QuizModal topic={topic} onClose={() => setShowQuiz(false)} />}
    </div>
  );
}
