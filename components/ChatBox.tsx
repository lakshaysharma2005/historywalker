'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Topic } from '@/types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Props {
  topic: Topic;
}

export default function ChatBox({ topic }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    setMessages(m => [...m, { role: 'user', content: text }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          topicContext: {
            topic: topic.topic,
            era: topic.era,
            description: topic.description,
          },
        }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role: 'assistant', content: data.reply || 'I cannot answer that right now.' }]);
    } catch {
      setMessages(m => [...m, { role: 'assistant', content: 'An error occurred. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {/* Messages */}
      {messages.length > 0 && (
        <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-xs leading-relaxed p-2.5 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-white/5 text-[#f0f0f5] ml-4'
                    : 'bg-blue-500/10 text-blue-200 border border-blue-500/20'
                }`}
              >
                {msg.role === 'assistant' && (
                  <span className="text-blue-400 font-medium text-xs block mb-1">Historical Guide</span>
                )}
                {msg.content}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder={`Ask about ${topic.topic}...`}
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-[#f0f0f5] placeholder-white/20 focus:outline-none focus:border-white/20"
          disabled={loading}
        />
        <button
          onClick={send}
          disabled={!input.trim() || loading}
          className="px-3 py-2 bg-blue-600/80 hover:bg-blue-600 disabled:opacity-30 rounded-lg text-xs text-white transition-colors"
        >
          {loading ? '...' : '→'}
        </button>
      </div>
    </div>
  );
}
