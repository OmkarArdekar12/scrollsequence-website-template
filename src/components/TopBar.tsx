"use client";

import { motion } from "framer-motion";
import { AUTOPLAY_DURATION_MS } from "@/hooks/useSlideNavigation";

type TopBarProps = {
  total: number;
  activeIndex: number;
  isAutoplay: boolean;
  siteName: string;
  onToggleAutoplay: () => void;
  onJump: (i: number) => void;
};

export default function TopBar({
  total,
  activeIndex,
  isAutoplay,
  siteName,
  onToggleAutoplay,
  onJump,
}: TopBarProps) {
  return (
    <div className="absolute top-0 left-0 right-0 z-30 px-5 sm:px-8 pt-5 sm:pt-6">
      <div className="flex items-center justify-between gap-4 mb-3">
        <span className="font-mono text-[0.62rem] sm:text-xs tracking-widest2 uppercase text-reel-paper/80 truncate">
          {siteName}
        </span>

        <div className="flex items-center gap-4 shrink-0">
          <span className="font-mono text-[0.62rem] sm:text-xs tracking-widest2 text-reel-fade">
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="text-amber"> / </span>
            {String(total).padStart(2, "0")}
          </span>

          <button
            onClick={onToggleAutoplay}
            className={`group relative flex items-center gap-2 rounded-full pl-3 pr-4 py-1.5 font-mono text-[0.62rem] sm:text-xs tracking-widest2 uppercase transition-colors duration-300 ${
              isAutoplay
                ? "bg-amber text-reel-black"
                : "bg-reel-paper/10 text-reel-paper hover:bg-reel-paper/20 backdrop-blur-sm"
            }`}
          >
            <span
              className={`relative flex h-2 w-2 ${isAutoplay ? "" : ""}`}
              aria-hidden="true"
            >
              {isAutoplay && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-reel-black/60" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  isAutoplay ? "bg-reel-black" : "bg-amber"
                }`}
              />
            </span>
            {isAutoplay ? "Touring" : "Take the Tour"}
          </button>
        </div>
      </div>

      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => {
          const isPast = i < activeIndex;
          const isCurrent = i === activeIndex;
          return (
            <button
              key={i}
              onClick={() => onJump(i)}
              aria-label={`Go to frame ${i + 1}`}
              className="group relative h-[3px] flex-1 rounded-full bg-reel-paper/15 overflow-hidden"
            >
              {isPast && (
                <span className="absolute inset-0 bg-amber rounded-full" />
              )}
              {isCurrent && (
                <motion.span
                  key={`${i}-${isAutoplay}`}
                  className="absolute inset-y-0 left-0 bg-amber rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: isAutoplay ? AUTOPLAY_DURATION_MS / 1000 : 0.45,
                    ease: isAutoplay ? "linear" : "easeOut",
                  }}
                />
              )}
              <span className="absolute -inset-x-0 -inset-y-2 sm:hidden" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
