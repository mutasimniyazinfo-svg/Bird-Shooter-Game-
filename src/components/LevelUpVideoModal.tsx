import React, { useEffect, useRef, useState } from 'react';
import { SkipForward, Volume2 } from 'lucide-react';

interface LevelUpVideoModalProps {
  levelNumber: number;
  soundEnabled: boolean;
  soundVolume: number;
  onComplete: () => void;
}

const LEVEL_UP_VIDEO_SRC =
  '/assets/aistudio/gemini_generated_video_81ecd3e1_46b6a8b2.mp4';

export const LevelUpVideoModal: React.FC<LevelUpVideoModalProps> = ({
  levelNumber,
  soundEnabled,
  soundVolume,
  onComplete
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const completedRef = useRef(false);

  const [needsSoundTap, setNeedsSoundTap] = useState(false);

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    completedRef.current = false;
    let endDelayTimeout: number | null = null;
    let safetyTimeout: number | null = null;

    const scheduleSafety = (ms: number) => {
      if (safetyTimeout !== null) window.clearTimeout(safetyTimeout);
      safetyTimeout = window.setTimeout(() => {
        finishOnce();
      }, ms);
    };

    video.currentTime = 0;
    video.volume = soundEnabled ? Math.min(1, Math.max(0.8, soundVolume)) : 0;
    video.muted = !soundEnabled;

    const tryPlay = async () => {
      try {
        await video.play();
        setNeedsSoundTap(false);
      } catch {
        // Fallback if mobile browser blocks unmuted autoplay
        try {
          video.muted = true;
          await video.play();
          if (soundEnabled) {
            setNeedsSoundTap(true);
          }
        } catch {
          // If playback completely fails, move to win modal quickly
          scheduleSafety(1200);
        }
      }
    };

    void tryPlay();

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        scheduleSafety(Math.ceil((video.duration + 3.5) * 1000));
      }
    };

    const handleEnded = () => {
      endDelayTimeout = window.setTimeout(() => {
        finishOnce();
      }, 300);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    // Safety fallback for the 10-second level-up clip
    scheduleSafety(15000);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
      if (endDelayTimeout !== null) window.clearTimeout(endDelayTimeout);
      if (safetyTimeout !== null) window.clearTimeout(safetyTimeout);
      try {
        video.pause();
      } catch {
        // Ignore pause error
      }
    };
  }, [soundEnabled, soundVolume]);

  const handleEnableSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = Math.min(1, Math.max(0.8, soundVolume));
    void video.play().catch(() => {
      // Ignore
    });
    setNeedsSoundTap(false);
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/92 backdrop-blur-sm animate-fade-in select-none">
      <div className="relative w-full h-full max-w-4xl flex items-center justify-center">
        <div className="relative max-w-full max-h-full aspect-video rounded-xl sm:rounded-2xl border-2 sm:border-4 border-amber-400 shadow-2xl overflow-hidden bg-black flex items-center justify-center">
          <video
            ref={videoRef}
            src={LEVEL_UP_VIDEO_SRC}
            playsInline
            autoPlay
            preload="auto"
            className="w-full h-full object-contain block"
          />

          {/* Top Bar Over Video */}
          <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-2 pointer-events-none">
            <span className="bg-amber-400/95 text-amber-950 font-cartoon font-extrabold px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs shadow-md uppercase tracking-wider">
              Level {levelNumber} Up!
            </span>

            <button
              type="button"
              id="btn-skip-level-up-video"
              onClick={finishOnce}
              className="pointer-events-auto flex items-center gap-1 bg-slate-900/85 hover:bg-slate-800 text-white border border-slate-600 font-cartoon text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-xl shadow-lg cursor-pointer active:scale-95 transition-transform"
            >
              <span>SKIP</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          {needsSoundTap && (
            <button
              type="button"
              onClick={handleEnableSound}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-amber-950 font-cartoon text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full shadow-xl border-2 border-white/60 cursor-pointer animate-bounce"
            >
              <Volume2 className="w-4 h-4" />
              <span>TAP FOR SOUND</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
