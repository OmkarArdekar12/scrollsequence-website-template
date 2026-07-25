"use client";

import { AnimatePresence, motion } from "framer-motion";

type ContentOverlayProps = {
  html: string | null;
  activeIndex: number;
};

export default function ContentOverlay({
  html,
  activeIndex,
}: ContentOverlayProps) {
  if (!html) return null;

  return (
    <div className="absolute inset-0 flex items-end sm:items-center pointer-events-none">
      <div className="w-full px-6 sm:px-14 lg:px-20 pb-28 sm:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="prose-frame max-w-2xl pointer-events-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
