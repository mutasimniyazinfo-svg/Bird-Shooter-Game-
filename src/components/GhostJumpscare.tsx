import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { soundManager } from '../audio/soundManager';
import ghostClownImg from '../assets/images/horror_ghost_clown_1796804141497.jpg';
import ghostShadowImg from '../assets/images/horror_ghost_shadow_1796804140954.jpg';
import ghostWitchImg from '../assets/images/horror_ghost_witch_1796804142148.jpg';
import ghostDemonImg from '../assets/images/horror_ghost_demon_1796804142554.jpg';
import ghostNunImg from '../assets/images/horror_nightmare_nun_1797000729514.jpg';
import ghostSkullImg from '../assets/images/horror_nightmare_skull_1797000729376.jpg';
import ghostDollImg from '../assets/images/horror_nightmare_doll_1797000729337.jpg';
import ghostReaperImg from '../assets/images/horror_nightmare_reaper_1797000731106.jpg';

interface GhostJumpscareProps {
  levelNumber: number;
  originDx: number;
  originDy: number;
  vibrationEnabled: boolean;
  onComplete: () => void;
}

interface HorrorGhostVariant {
  id: string;
  kind: 'image' | 'analog_void' | 'analog_crimson';
  src?: string;
  alt: string;
  tintClass: string;
}

const HORROR_GHOSTS: HorrorGhostVariant[] = [
  {
    id: 'nun',
    kind: 'image',
    src: ghostNunImg,
    alt: 'Demonic veiled horror nun entity',
    tintClass: 'from-red-950/80 via-black/40 to-amber-950/75'
  },
  {
    id: 'clown',
    kind: 'image',
    src: ghostClownImg,
    alt: 'Red-eyed horror clown face',
    tintClass: 'from-red-950/75 via-black/40 to-red-900/70'
  },
  {
    id: 'skull',
    kind: 'image',
    src: ghostSkullImg,
    alt: 'Burning crimson-eyed obsidian skull wraith',
    tintClass: 'from-rose-950/80 via-black/45 to-red-950/75'
  },
  {
    id: 'shadow',
    kind: 'image',
    src: ghostShadowImg,
    alt: 'Shadow doorway phantom with glowing white eyes',
    tintClass: 'from-zinc-950/80 via-black/45 to-slate-900/75'
  },
  {
    id: 'doll',
    kind: 'image',
    src: ghostDollImg,
    alt: 'Possessed cracked porcelain horror doll',
    tintClass: 'from-red-950/80 via-black/45 to-zinc-950/80'
  },
  {
    id: 'witch',
    kind: 'image',
    src: ghostWitchImg,
    alt: 'Pale screaming horror spirit face',
    tintClass: 'from-slate-950/75 via-black/40 to-zinc-900/75'
  },
  {
    id: 'reaper',
    kind: 'image',
    src: ghostReaperImg,
    alt: 'Hooded fiery-eyed shadow reaper demon',
    tintClass: 'from-orange-950/80 via-black/45 to-red-950/80'
  },
  {
    id: 'demon',
    kind: 'image',
    src: ghostDemonImg,
    alt: 'Blue-skinned glowing-eyed demon spirit',
    tintClass: 'from-cyan-950/75 via-black/45 to-teal-950/75'
  },
  {
    id: 'void_watcher',
    kind: 'analog_void',
    alt: 'Six-eyed pitch-black analog horror entity',
    tintClass: 'from-zinc-900/75 via-black/50 to-slate-950/80'
  },
  {
    id: 'crimson_abyss',
    kind: 'analog_crimson',
    alt: 'Crimson abyss nightmare demon',
    tintClass: 'from-red-950/85 via-black/45 to-rose-950/80'
  }
];

const preloadedImageCache: HTMLImageElement[] = [];

export function preloadHorrorGhostAssets() {
  if (typeof window === 'undefined' || preloadedImageCache.length > 0) return;
  HORROR_GHOSTS.forEach((ghost) => {
    if (ghost.src) {
      const img = new Image();
      img.decoding = 'async';
      img.src = ghost.src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {
          // Ignore decode errors during background preload
        });
      }
      preloadedImageCache.push(img);
    }
  });
}

const AnalogVoidEntity: React.FC<{ variant: 'void' | 'crimson' }> = ({ variant }) => {
  const isCrimson = variant === 'crimson';
  const eyeColor = isCrimson ? '#ef4444' : '#ffffff';
  const coreColor = isCrimson ? '#fef08a' : '#020617';
  const auraColor = isCrimson ? 'rgba(220,38,38,0.45)' : 'rgba(255,255,255,0.28)';

  return (
    <div className="w-full h-full flex items-center justify-center bg-black relative overflow-hidden">
      <svg
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`abyssGlow-${variant}`} cx="50%" cy="48%" r="52%">
            <stop offset="0%" stopColor={auraColor} />
            <stop offset="55%" stopColor={isCrimson ? '#2a0404' : '#090d16'} stopOpacity="0.6" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>
          <filter id={`horrorGlow-${variant}`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="800" height="450" fill={`url(#abyssGlow-${variant})`} />

        {/* Sinister Shadow Silhouette Head */}
        <path
          d="M235 450 C225 320 250 180 285 95 C325 25 475 25 515 95 C550 180 575 320 565 450 Z"
          fill="#020305"
          opacity="0.96"
        />

        {/* Piercing Horror Eyes */}
        <g filter={`url(#horrorGlow-${variant})`}>
          {isCrimson ? (
            <>
              <ellipse cx="330" cy="165" rx="42" ry="26" transform="rotate(14 330 165)" fill={eyeColor} />
              <ellipse cx="470" cy="165" rx="42" ry="26" transform="rotate(-14 470 165)" fill={eyeColor} />
              <circle cx="335" cy="166" r="8" fill={coreColor} />
              <circle cx="465" cy="166" r="8" fill={coreColor} />
              {/* Extra sinister upper eyes */}
              <ellipse cx="355" cy="108" rx="18" ry="10" transform="rotate(20 355 108)" fill="#fca5a5" />
              <ellipse cx="445" cy="108" rx="18" ry="10" transform="rotate(-20 445 108)" fill="#fca5a5" />
              <circle cx="356" cy="108" r="3.5" fill="#000000" />
              <circle cx="444" cy="108" r="3.5" fill="#000000" />
            </>
          ) : (
            <>
              {/* Main wide staring eyes */}
              <circle cx="328" cy="158" r="38" fill="#ffffff" />
              <circle cx="472" cy="158" r="38" fill="#ffffff" />
              <circle cx="332" cy="158" r="7" fill="#000000" />
              <circle cx="468" cy="158" r="7" fill="#000000" />
              {/* Uncanny extra void eyes */}
              <circle cx="354" cy="96" r="14" fill="#e2e8f0" />
              <circle cx="446" cy="96" r="14" fill="#e2e8f0" />
              <circle cx="354" cy="96" r="3.5" fill="#000000" />
              <circle cx="446" cy="96" r="3.5" fill="#000000" />
              <circle cx="288" cy="112" r="10" fill="#cbd5e1" />
              <circle cx="512" cy="112" r="10" fill="#cbd5e1" />
              <circle cx="288" cy="112" r="2.5" fill="#000000" />
              <circle cx="512" cy="112" r="2.5" fill="#000000" />
            </>
          )}
        </g>

        {/* Wide Gaping Jagged Horror Jaw & Razor Fangs */}
        <path
          d="M270 250 Q400 225 530 250 Q555 395 400 412 Q245 395 270 250 Z"
          fill="#000000"
          stroke={isCrimson ? '#991b1b' : '#475569'}
          strokeWidth="4"
        />

        {/* Upper Razor Teeth */}
        {[288, 314, 342, 370, 400, 430, 458, 486, 512].map((tx, idx) => (
          <polygon
            key={`up-${idx}`}
            points={`${tx - 11},246 ${tx},296 ${tx + 11},246`}
            fill={isCrimson ? '#fee2e2' : '#f8fafc'}
          />
        ))}

        {/* Lower Razor Teeth */}
        {[294, 322, 352, 384, 416, 448, 478, 506].map((tx, idx) => (
          <polygon
            key={`lo-${idx}`}
            points={`${tx - 11},388 ${tx},336 ${tx + 11},388`}
            fill={isCrimson ? '#fecaca' : '#e2e8f0'}
          />
        ))}
      </svg>
    </div>
  );
};

export const GhostJumpscare: React.FC<GhostJumpscareProps> = ({
  levelNumber,
  originDx,
  originDy,
  vibrationEnabled,
  onComplete
}) => {
  const lungeRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);
  const canSkipRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const [isExiting, setIsExiting] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  // Rotate sequentially through all 10 horror ghosts level by level (1..10 -> repeats)
  const ghost = HORROR_GHOSTS[Math.max(0, levelNumber - 1) % HORROR_GHOSTS.length];

  useLayoutEffect(() => {
    if (lungeRef.current) {
      lungeRef.current.style.setProperty('--ghost-dx', `${originDx}px`);
      lungeRef.current.style.setProperty('--ghost-dy', `${originDy}px`);
    }
  }, [originDx, originDy]);

  useEffect(() => {
    setImgFailed(false);
  }, [levelNumber]);

  useEffect(() => {
    completedRef.current = false;
    canSkipRef.current = false;
    soundManager.playGhostJumpscare();

    if (vibrationEnabled && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([120, 35, 180, 40, 140]);
      } catch {
        // Vibration unsupported
      }
    }

    const skipGuardTimer = window.setTimeout(() => {
      canSkipRef.current = true;
    }, 850);

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 1580);

    const doneTimer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        soundManager.stopHorrorAudio();
        onCompleteRef.current();
      }
    }, 1820);

    return () => {
      window.clearTimeout(skipGuardTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      soundManager.stopHorrorAudio();
    };
  }, [vibrationEnabled]);

  const handleSkip = () => {
    if (!canSkipRef.current || completedRef.current) return;
    completedRef.current = true;
    soundManager.stopHorrorAudio();
    onCompleteRef.current();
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
            {ghost.kind === 'analog_void' ? (
              <AnalogVoidEntity variant="void" />
            ) : ghost.kind === 'analog_crimson' ? (
              <AnalogVoidEntity variant="crimson" />
            ) : !imgFailed && ghost.src ? (
              <img
                src={ghost.src}
                alt={ghost.alt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center brightness-110 contrast-125"
              />
            ) : (
              <AnalogVoidEntity variant="crimson" />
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
