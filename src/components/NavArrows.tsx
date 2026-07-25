"use client";

type NavArrowsProps = {
  onPrev: () => void;
  onNext: () => void;
};

export default function NavArrows({ onPrev, onNext }: NavArrowsProps) {
  return (
    <div className="absolute right-5 sm:right-8 bottom-6 sm:bottom-8 z-30 flex sm:flex-col gap-2">
      <button
        onClick={onPrev}
        aria-label="Previous frame"
        className="flex items-center justify-center w-11 h-11 rounded-full bg-reel-paper/10 hover:bg-amber hover:text-reel-black text-reel-paper backdrop-blur-sm transition-colors duration-300"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="rotate-90"
        >
          <path
            d="M3 6l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        onClick={onNext}
        aria-label="Next frame"
        className="flex items-center justify-center w-11 h-11 rounded-full bg-reel-paper/10 hover:bg-amber hover:text-reel-black text-reel-paper backdrop-blur-sm transition-colors duration-300"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="-rotate-90"
        >
          <path
            d="M3 6l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
