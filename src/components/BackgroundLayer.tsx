"use client";

import { AnimatePresence, motion } from "framer-motion";

type BackgroundLayerProps = {
  image: string | null;
  activeIndex: number;
};

export default function BackgroundLayer({
  image,
  activeIndex,
}: BackgroundLayerProps) {
  return (
    <div className="absolute inset-0 bg-reel-black">
      <AnimatePresence initial={false}>
        <motion.div
          key={activeIndex}
          className="absolute inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.45, 0, 0.2, 1] }}
        >
          {image ? (
            <img
              src={image}
              alt=""
              className="w-full h-full object-cover animate-kenburns"
              draggable={false}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-reel-charcoal via-reel-panel to-reel-black" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-reel-black via-reel-black/35 to-reel-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-reel-black/70 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
