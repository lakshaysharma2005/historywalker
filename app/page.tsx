'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppState, useClearSession } from '@/lib/state';
import { DEMO_TOPICS } from '@/lib/demo-data';
import { Topic } from '@/types';

export default function LandingPage() {
  const router = useRouter();
  const { state, dispatch } = useAppState();
  const clearSession = useClearSession();

  const [tab, setTab] = useState<'upload' | 'paste'>('paste');
  const [text, setText] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const hasExistingSession = state.topics.length > 0 && state.processingStatus !== 'idle';

  const handleDemo = () => {
    clearSession();
    dispatch({ type: 'SET_TOPICS', topics: DEMO_TOPICS });
    dispatch({ type: 'SET_PROCESSING_STATUS', status: 'done' });
    router.push('/dashboard');
  };

  const handleFile = useCallback(async (file: File) => {
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      const t = await file.text();
      setText(t);
      setTab('paste');
    } else if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
      // For PDF, just note the filename and ask user to paste text
      setText(`[PDF uploaded: ${file.name}]\n\nPlease paste the text content of your syllabus below, or use a text file.`);
      setTab('paste');
    } else {
      const t = await file.text();
      setText(t);
      setTab('paste');
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleSubmit = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/parse-syllabus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error(`Parse failed: ${res.statusText}`);
      const { topics }: { topics: Topic[] } = await res.json();

      if (!topics || topics.length === 0) {
        throw new Error('No historical topics found in this syllabus. Try a different document.');
      }

      clearSession();
      dispatch({ type: 'SET_TOPICS', topics });
      dispatch({ type: 'SET_PROCESSING_STATUS', status: 'scraping' });
      router.push('/processing');
    } catch (err) {
      setError(String(err));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        {/* Globe animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-8xl mb-6 select-none"
        >
          🌍
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className="text-5xl sm:text-6xl font-bold text-[#f0f0f5] mb-4 tracking-tight">
            History<span className="text-blue-400">Walker</span>
          </h1>
          <p className="text-xl text-[#8888aa] max-w-lg mx-auto mb-2">
            Step inside history. Upload your course syllabus and walk through immersive 3D worlds of every era.
          </p>
          <p className="text-sm text-white/30 max-w-md mx-auto mb-10">
            Powered by World Labs Marble · Claude AI · Real historical reference images
          </p>
        </motion.div>

        {/* Resume session */}
        {hasExistingSession && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-md mb-6 p-4 rounded-xl border border-blue-500/30 bg-blue-500/10 text-sm"
          >
            <p className="text-blue-300 mb-3">
              You have a previous session with {state.topics.length} topics.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => router.push(state.processingStatus === 'done' ? '/dashboard' : '/processing')}
                className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
              >
                Resume Session
              </button>
              <button
                onClick={clearSession}
                className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-white/50 text-sm transition-colors"
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="w-full max-w-xl"
        >
          {/* Tabs */}
          <div className="flex gap-1 mb-4 bg-white/5 rounded-xl p-1">
            {(['paste', 'upload'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  tab === t ? 'bg-white/10 text-[#f0f0f5]' : 'text-[#8888aa] hover:text-white'
                }`}
              >
                {t === 'paste' ? 'Paste Syllabus' : 'Upload File'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === 'paste' ? (
              <motion.div key="paste" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <textarea
                  value={text}
                  onChange={e => setText(e.target.value)}
                  placeholder="Paste your course syllabus here... (any history course works great)"
                  rows={8}
                  className="w-full bg-[#111118] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#f0f0f5] placeholder-white/20 focus:outline-none focus:border-white/20 resize-none"
                />
              </motion.div>
            ) : (
              <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div
                  onDrop={handleDrop}
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  className={`relative border-2 border-dashed rounded-xl h-40 flex flex-col items-center justify-center gap-3 transition-colors cursor-pointer ${
                    dragOver ? 'border-blue-500/60 bg-blue-500/10' : 'border-white/10 bg-[#111118] hover:border-white/20'
                  }`}
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  <span className="text-4xl">📄</span>
                  <p className="text-[#8888aa] text-sm">Drop your syllabus here or click to browse</p>
                  <p className="text-white/20 text-xs">PDF, TXT, DOCX supported</p>
                  <input
                    id="file-input"
                    type="file"
                    accept=".pdf,.txt,.docx"
                    className="hidden"
                    onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
                  />
                </div>
                {text && (
                  <p className="text-xs text-emerald-400 mt-2">File loaded — switch to Paste tab to review</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm mt-3 text-left">
              {error}
            </motion.p>
          )}

          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSubmit}
              disabled={!text.trim() || loading}
              className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-medium transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  Analyzing Syllabus...
                </>
              ) : (
                'Generate Worlds →'
              )}
            </button>

            <button
              onClick={handleDemo}
              className="px-5 py-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 font-medium text-sm transition-colors whitespace-nowrap"
            >
              Try Demo ⚡
            </button>
          </div>

          <p className="text-xs text-white/20 mt-3 text-center">
            The demo loads a pre-built American History course with 8 fully generated worlds
          </p>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-2 justify-center mt-12 max-w-xl"
        >
          {[
            '🏛️ Walk through ancient civilizations',
            '⚔️ Stand on historic battlefields',
            '🚀 Explore space history',
            '📸 Real reference photos alongside 3D worlds',
            '🧭 Discovery guides & quizzes',
            '💬 Ask an AI historical guide',
          ].map((feature, i) => (
            <span
              key={i}
              className="px-3 py-1.5 rounded-full text-xs border border-white/5 bg-white/[0.02] text-[#8888aa]"
            >
              {feature}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
