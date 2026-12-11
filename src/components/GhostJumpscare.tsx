import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { soundManager } from '../audio/soundManager';
import ghostClownImg from '../assets/images/horror_ghost_clown_1796804141497.jpg';
import ghostShadowImg from '../assets/images/horror_ghost_shadow_1796804140954.jpg';
import ghostWitchImg from '../assets/images/horror_ghost_witch_1796804142148.jpg';
import ghostDemonImg from '../assets/images/horror_ghost_demon_1796804142554.jpg';

interface GhostJumpscareProps {
  levelNumber: number;
  originDx: number;
  originDy: number;
  vibrationEnabled: boolean;
  onComplete: () => void;
}

interface HorrorGhostVariant {
  id: string;
  src: string;
  alt: string;
  tintClass: string;
}

const HORROR_GHOSTS: HorrorGhostVariant[] = [
  {
    id: 'clown',
    src: ghostClownImg,
    alt: 'Red-eyed horror clown face',
    tintClass: 'from-red-950/75 via-black/40 to-red-900/70'
  },
  {
    id: 'shadow',
    src: ghostShadowImg,
    alt: 'Shadow doorway phantom with glowing white eyes',
    tintClass: 'from-zinc-950/80 via-black/45 to-slate-900/75'
  },
  {
    id: 'witch',
    src: ghostWitchImg,
    alt: 'Pale screaming horror spirit face',
    tintClass: 'from-slate-950/75 via-black/40 to-zinc-900/75'
  },
  {
    id: 'demon',
    src: ghostDemonImg,
    alt: 'Blue-skinned glowing-eyed demon spirit',
    tintClass: 'from-cyan-950/75 via-black/45 to-teal-950/75'
  }
];

export function preloadHorrorGhostAssets() {
  if (typeof window === 'undefined') return;
  HORROR_GHOSTS.forEach((ghost) => {
    const img = new Image();
    img.src = ghost.src;
  });
}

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
  const [imgFailed, setImgFailed] = useState(false);

  // Rotate sequentially through all 4 horror ghosts level by level (1 -> 2 -> 3 -> 4 -> 1...)
  const ghost = HORROR_GHOSTS[Math.max(0, levelNumber - 1) % HORROR_GHOSTS.length];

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
        navigator.vibrate([120, 35, 180, 40, 140]);
      } catch {
        // Vibration unsupported
      }
    }

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 1580);

    const doneTimer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        soundManager.stopHorrorAudio();
        onComplete();
      }
    }, 1820);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      soundManager.stopHorrorAudio();
    };
  }, [onComplete, vibrationEnabled]);

  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    soundManager.stopHorrorAudio();
    onComplete();
  };

  return (
    <div
      data-no-auto-landscape="true"
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      aria-label="Horror ghost surprise, tap to continue"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleSkip();
      }}
      className={`fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-black select-none cursor-pointer ${
        isExiting ? 'animate-ghost-exit' : ''
      }`}
    >
      {/* Full-Screen Shaking Jumpscare Container */}
      <div className="relative w-full h-full flex items-center justify-center animate-ghost-shake">
        {/* Horror Ghost Lunging Out From the Birds Area to Fill the Entire Screen */}
        <div
          ref={lungeRef}
          className="relative w-full h-full flex items-center justify-center animate-ghost-lunge"
        >
          <div className="relative w-full h-full animate-ghost-wobble flex items-center justify-center bg-black">
            {!imgFailed ? (
              <img
                src={ghost.src}
                alt={ghost.alt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center brightness-110 contrast-125"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-red-950 via-black to-black text-red-400">
                <span className="text-7xl sm:text-9xl">💀</span>
              </div>
            )}

            {/* Deep Horror Vignette Scrim */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.88)_100%)] pointer-events-none" />
          </div>
        </div>

        {/* Blood-Red / Colored Horror Strobe Flash Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${ghost.tintClass} mix-blend-screen pointer-events-none animate-ghost-flash`}
        />

        {/* Sudden Stark White Strobe Lightning Bursts */}
        <div className="absolute inset-0 bg-white/85 mix-blend-overlay pointer-events-none animate-ghost-strobe" />
      </div>
    </div>
  );
};
