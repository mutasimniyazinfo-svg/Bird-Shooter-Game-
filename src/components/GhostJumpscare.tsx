import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { soundManager } from '../audio/soundManager';

interface GhostJumpscareProps {
  levelNumber: number;
  originDx: number;
  originDy: number;
  vibrationEnabled: boolean;
  onComplete: () => void;
}

const FUNNY_QUIPS = [
  'Did I scare you?! 😂',
  'Boo-yah! Bottles smashed!',
  'The birds sent me! 🐦👻',
  'Spooky victory surprise!',
  'Gotcha! Nice aim! 👻'
];

export const GhostJumpscare: React.FC<GhostJumpscareProps> = ({
  levelNumber,
  originDx,
  originDy,
  vibrationEnabled,
  onComplete
}) => {
  const lungeRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);
  const [isExiting, setIsExiting] = useState(false);

  const quip = FUNNY_QUIPS[(levelNumber - 1) % FUNNY_QUIPS.length];

  useLayoutEffect(() => {
    if (lungeRef.current) {
      lungeRef.current.style.setProperty('--ghost-dx', `${originDx}px`);
      lungeRef.current.style.setProperty('--ghost-dy', `${originDy}px`);
    }
  }, [originDx, originDy]);

  useEffect(() => {
    soundManager.playGhostJumpscare();

    if (vibrationEnabled && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([85, 35, 130]);
      } catch {
        // Vibration unsupported
      }
    }

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 1680);

    const doneTimer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 1940);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, vibrationEnabled]);

  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  return (
    <div
      data-no-auto-landscape="true"
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      aria-label="Ghost surprise celebration, tap to continue"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleSkip();
      }}
      className={`fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-slate-950/90 backdrop-blur-xs select-none cursor-pointer ${
        isExiting ? 'animate-ghost-exit' : ''
      }`}
    >
      {/* Sudden Haunted Flash Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/90 via-purple-950/80 to-cyan-950/90 pointer-events-none animate-ghost-flash" />

      {/* Full-Screen Shaking Container */}
      <div className="relative w-full h-full flex items-center justify-center animate-ghost-shake">
        {/* Radial Spectral Speed Lines */}
        <svg
          viewBox="0 0 800 600"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ghostAura" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="600" fill="url(#ghostAura)" />
          {Array.from({ length: 18 }).map((_, idx) => {
            const angle = (idx / 18) * Math.PI * 2;
            const x1 = 400 + Math.cos(angle) * 140;
            const y1 = 300 + Math.sin(angle) * 110;
            const x2 = 400 + Math.cos(angle) * 460;
            const y2 = 300 + Math.sin(angle) * 380;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={idx % 2 === 0 ? '#67e8f9' : '#c084fc'}
                strokeWidth={idx % 3 === 0 ? '4' : '2'}
                strokeLinecap="round"
                opacity="0.45"
              />
            );
          })}
        </svg>

        {/* Ghost Lunging From the Birds Area to Fill the Whole Screen */}
        <div
          ref={lungeRef}
          className="relative w-full h-full flex flex-col items-center justify-center animate-ghost-lunge"
        >
          <div className="w-full h-full max-w-[92vmin] max-h-[82vmin] flex flex-col items-center justify-center animate-ghost-wobble px-4">
            <svg
              viewBox="0 0 420 380"
              className="w-full h-full drop-shadow-[0_0_45px_rgba(34,211,238,0.65)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ghostCloak" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="65%" stopColor="#e0f2fe" />
                  <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.92" />
                </linearGradient>
                <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fde047" />
                  <stop offset="65%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#0891b2" />
                </radialGradient>
              </defs>

              {/* Floating Spectral Wisps */}
              <circle cx="52" cy="115" r="14" fill="#67e8f9" opacity="0.55" />
              <circle cx="368" cy="105" r="18" fill="#c084fc" opacity="0.5" />
              <circle cx="78" cy="285" r="10" fill="#a5f3fc" opacity="0.5" />
              <circle cx="348" cy="272" r="12" fill="#f0abfc" opacity="0.5" />

              {/* Reaching Left & Right Spectral Hands */}
              <path
                d="M78 190 C34 166 16 196 36 226 C52 246 80 232 96 220 Z"
                fill="url(#ghostCloak)"
                stroke="#0f172a"
                strokeWidth="7"
                strokeLinejoin="round"
              />
              <path
                d="M342 190 C386 166 404 196 384 226 C368 246 340 232 324 220 Z"
                fill="url(#ghostCloak)"
                stroke="#0f172a"
                strokeWidth="7"
                strokeLinejoin="round"
              />

              {/* Main Ghost Body */}
              <path
                d="M210 26 C115 26 70 100 72 204 C73 262 60 318 82 346 C100 368 126 322 146 348 C166 374 188 326 210 350 C232 374 254 326 274 348 C294 370 320 322 338 346 C360 318 347 262 348 204 C350 100 305 26 210 26 Z"
                fill="url(#ghostCloak)"
                stroke="#0f172a"
                strokeWidth="9"
                strokeLinejoin="round"
              />

              {/* Inner Spectral Cheek Glow */}
              <ellipse cx="122" cy="196" rx="20" ry="12" fill="#f472b6" opacity="0.38" />
              <ellipse cx="298" cy="196" rx="20" ry="12" fill="#f472b6" opacity="0.38" />

              {/* Dramatic Spooky-Funny Eyebrows */}
              <path
                d="M116 112 L176 130"
                stroke="#0f172a"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M304 112 L244 130"
                stroke="#0f172a"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Big Glowing Haunted Eyes */}
              <ellipse cx="152" cy="158" rx="34" ry="38" fill="#0f172a" />
              <ellipse cx="268" cy="158" rx="34" ry="38" fill="#0f172a" />
              <circle cx="154" cy="158" r="22" fill="url(#eyeGlow)" />
              <circle cx="266" cy="158" r="22" fill="url(#eyeGlow)" />
              <circle cx="158" cy="156" r="10" fill="#0f172a" />
              <circle cx="262" cy="156" r="10" fill="#0f172a" />
              <circle cx="163" cy="147" r="6" fill="#ffffff" />
              <circle cx="267" cy="147" r="6" fill="#ffffff" />

              {/* Wide "BOO!" Mouth with Cartoon Fangs & Cheeky Tongue */}
              <path
                d="M148 214 Q210 198 272 214 Q282 288 210 296 Q138 288 148 214 Z"
                fill="#0f172a"
                stroke="#0f172a"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              {/* Funny Pink Tongue */}
              <path
                d="M182 268 Q210 248 238 268 Q232 294 210 294 Q188 294 182 268 Z"
                fill="#fb7185"
              />
              {/* Little Vampire Fangs */}
              <polygon points="164,212 178,236 190,213" fill="#ffffff" />
              <polygon points="230,213 242,236 256,212" fill="#ffffff" />
            </svg>

            {/* Comic "BOO!!" Headline & Funny Reaction */}
            <div className="-mt-4 sm:-mt-6 flex flex-col items-center text-center pointer-events-none">
              <div className="px-5 py-1 bg-gradient-to-r from-amber-300 via-yellow-300 to-cyan-300 text-slate-950 font-cartoon font-extrabold text-3xl sm:text-5xl tracking-wide rounded-2xl border-4 border-slate-950 shadow-[0_6px_0_#0f172a] -rotate-2">
                BOO!! 👻
              </div>
              <p className="mt-2 font-cartoon text-base sm:text-xl font-bold text-cyan-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                {quip}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Skip Prompt */}
      <span className="fixed bottom-3 left-1/2 -translate-x-1/2 text-xs font-semibold text-cyan-200/75 tracking-wide pointer-events-none">
        Tap anywhere to continue
      </span>
    </div>
  );
};
