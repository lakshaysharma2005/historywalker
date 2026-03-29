'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  images: string[];
  topicName: string;
}

export default function ReferenceImages({ images, topicName }: Props) {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const valid = images.filter(Boolean);

  if (valid.length === 0) return null;

  return (
    <>
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-1.5">
          {valid.slice(0, 6).map((img, i) => (
            <button
              key={i}
              onClick={() => setLightbox(img)}
              className="aspect-video rounded overflow-hidden border border-white/5 hover:border-white/20 transition-colors group relative"
            >
              <img
                src={img}
                alt={`${topicName} reference ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => { (e.target as HTMLImageElement).parentElement!.style.display = 'none'; }}
              />
            </button>
          ))}
        </div>
        <p className="text-xs text-white/20">Historical reference photos — compare with the 3D world</p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-8"
            onClick={() => setLightbox(null)}
          >
            <img
              src={lightbox}
              alt=""
              className="max-w-full max-h-full rounded-lg object-contain"
            />
            <button className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
