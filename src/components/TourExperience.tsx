"use client";

import { useSlideNavigation } from "@/hooks/useSlideNavigation";
import BackgroundLayer from "./BackgroundLayer";
import ContentOverlay from "./ContentOverlay";
import TopBar from "./TopBar";
import NavArrows from "./NavArrows";
import type { Slide } from "@/lib/utils";

type TourExperienceProps = {
  slides: Slide[];
  siteName: string;
};

export default function TourExperience({
  slides,
  siteName,
}: TourExperienceProps) {
  const total = slides.length;
  const {
    activeIndex,
    isAutoplay,
    goTo,
    next,
    prev,
    toggleAutoplay,
    onWheel,
    onTouchStart,
    onTouchEnd,
  } = useSlideNavigation(total);

  if (total === 0) {
    return (
      <main className="fixed inset-0 flex items-center justify-center bg-reel-black px-6 text-center">
        <p className="prose-frame text-reel-fade max-w-md">
          Add strings to <code>data/content.ts</code> and images to{" "}
          <code>/public/images</code> to populate this story.
        </p>
      </main>
    );
  }

  const active = slides[activeIndex];

  return (
    <main
      className="fixed inset-0 h-[100dvh] w-screen overflow-hidden select-none touch-none overscroll-none bg-reel-black"
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <BackgroundLayer image={active.image} activeIndex={activeIndex} />
      <ContentOverlay html={active.html} activeIndex={activeIndex} />

      <TopBar
        total={total}
        activeIndex={activeIndex}
        isAutoplay={isAutoplay}
        siteName={siteName}
        onToggleAutoplay={toggleAutoplay}
        onJump={goTo}
      />

      <NavArrows onPrev={prev} onNext={next} />

      <div className="hidden lg:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 flex-col gap-3">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="w-[5px] h-[5px] rounded-[1px] bg-reel-paper/20"
          />
        ))}
      </div>
    </main>
  );
}
