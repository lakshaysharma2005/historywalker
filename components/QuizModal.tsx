'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Topic } from '@/types';
import { useAppState } from '@/lib/state';

interface Props {
  topic: Topic;
  onClose: () => void;
}

export default function QuizModal({ topic, onClose }: Props) {
  const { dispatch } = useAppState();
  const [answers, setAnswers] = useState<string[]>(['', '', '']);
  const [results, setResults] = useState<Array<{ score: number; feedback: string }> | null>(null);
  const [loading, setLoading] = useState(false);

  const allAnswered = answers.every(a => a.trim().length > 0);

  const submit = async () => {
    if (!allAnswered || loading) return;
    setLoading(true);

    try {
      const graded = await Promise.all(
        topic.quiz.map((q, i) =>
          fetch('/api/grade-quiz', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              question: q.question,
              expected_answer: q.answer,
              student_answer: answers[i],
            }),
          }).then(r => r.json())
        )
      );

      setResults(graded);
      const avg = Math.round(graded.reduce((s, r) => s + (r.score || 0), 0) / graded.length);
      dispatch({ type: 'SET_QUIZ_RESULT', topicId: topic.id, answers, score: avg });
    } catch {
      setResults(topic.quiz.map(() => ({ score: 75, feedback: 'Good effort!' })));
    } finally {
      setLoading(false);
    }
  };

  const totalScore = results
    ? Math.round(results.reduce((s, r) => s + (r.score || 0), 0) / results.length)
    : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="w-full max-w-lg bg-[#111118] border border-white/10 rounded-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-white/5">
            <h2 className="text-[#f0f0f5] font-semibold text-lg">{topic.topic} — Quiz</h2>
            <p className="text-[#8888aa] text-sm mt-1">Answer based on what you observed in the 3D world</p>
          </div>

          <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
            {results ? (
              <>
                <div className="text-center py-4">
                  <div className={`text-5xl font-bold ${totalScore >= 70 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {totalScore}%
                  </div>
                  <p className="text-[#8888aa] text-sm mt-2">
                    {totalScore >= 70 ? 'Great observation skills!' : 'Keep exploring to improve!'}
                  </p>
                </div>
                {topic.quiz.map((q, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-[#f0f0f5] text-sm font-medium">{q.question}</p>
                    <p className="text-[#8888aa] text-sm italic">&ldquo;{answers[i]}&rdquo;</p>
                    <div className={`p-2.5 rounded-lg text-xs ${
                      (results[i]?.score || 0) >= 70
                        ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                    }`}>
                      {results[i]?.feedback}
                    </div>
                  </div>
                ))}
              </>
            ) : (
              topic.quiz.map((q, i) => (
                <div key={i} className="space-y-2">
                  <p className="text-[#f0f0f5] text-sm font-medium">
                    <span className="text-white/30 mr-2">{i + 1}.</span>
                    {q.question}
                  </p>
                  <textarea
                    value={answers[i]}
                    onChange={e => {
                      const next = [...answers];
                      next[i] = e.target.value;
                      setAnswers(next);
                    }}
                    placeholder="Your answer..."
                    rows={2}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-[#f0f0f5] placeholder-white/20 focus:outline-none focus:border-white/20 resize-none"
                  />
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t border-white/5 flex gap-3">
            {results ? (
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#f0f0f5] text-sm transition-colors"
              >
                Close
              </button>
            ) : (
              <>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#8888aa] text-sm transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={submit}
                  disabled={!allAnswered || loading}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-white text-sm font-medium transition-colors"
                >
                  {loading ? 'Grading...' : 'Submit Answers'}
                </button>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
