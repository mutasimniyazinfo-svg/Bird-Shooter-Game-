import React, { useEffect, useRef, useState } from 'react';
import { Volume2, X } from 'lucide-react';

interface FailMemeOverlayProps {
  videoSrc: string;
  title: string;
  soundEnabled: boolean;
  soundVolume: number;
  onClose: () => void;
}

export const FAIL_MEME_2X_VIDEO_SRC =
  '/assets/aistudio/InShot_20261212_080230122_dff1f13b.mp4';

export const FAIL_MEME_3X_VIDEO_SRC =
  '/assets/aistudio/___________________Amar_chater_bal_dhur_halar_put_ja___Dilogue_video_HD_360p__d662ee95.mp4';

export const FailMemeOverlay: React.FC<FailMemeOverlayProps> = ({
  videoSrc,
  title,
  soundEnabled,
  soundVolume,
  onClose
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [needsSoundTap, setNeedsSoundTap] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let closeTimeout: number | null = null;
    let fallbackTimeout: number | null = null;

    const scheduleFallback = (delayMs: number) => {
      if (fallbackTimeout !== null) window.clearTimeout(fallbackTimeout);
      fallbackTimeout = window.setTimeout(() => {
        onCloseRef.current();
      }, delayMs);
    };

    video.currentTime = 0;
    video.volume = soundEnabled ? Math.min(1, Math.max(0.75, soundVolume)) : 0;
    video.muted = !soundEnabled;

    const tryPlay = async () => {
      try {
        await video.play();
        setNeedsSoundTap(false);
      } catch {
        // If browser blocked unmuted autoplay, play muted and let user tap to unmute
        try {
          video.muted = true;
          await video.play();
          if (soundEnabled) {
            setNeedsSoundTap(true);
          }
        } catch {
          // Ignore playback failure
        }
      }
    };

    void tryPlay();

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        scheduleFallback(Math.ceil((video.duration + 4) * 1000));
      }
    };

    const handleEnded = () => {
      closeTimeout = window.setTimeout(() => {
        onCloseRef.current();
      }, 650);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    // Generous initial fallback in case metadata/ended stalls on slow network
    scheduleFallback(20000);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
      if (closeTimeout !== null) window.clearTimeout(closeTimeout);
      if (fallbackTimeout !== null) window.clearTimeout(fallbackTimeout);
      try {
        video.pause();
      } catch {
        // Ignore pause error
      }
    };
  }, [videoSrc, soundEnabled, soundVolume]);

  const handleEnableSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = Math.min(1, Math.max(0.75, soundVolume));
    video.currentTime = 0;
    void video.play().catch(() => {
      // Ignore
    });
    setNeedsSoundTap(false);
  };

  return (
    <div
      data-no-auto-landscape="true"
      className="absolute top-2 right-2 sm:top-3 sm:right-3 z-[65] w-[175px] min-[480px]:w-[215px] sm:w-[245px] pointer-events-auto animate-fade-in select-none"
    >
      <div className="relative bg-slate-950 border-2 border-amber-400 rounded-2xl shadow-2xl overflow-hidden ring-4 ring-black/50">
        {/* Compact Top Bar */}
        <div className="flex items-center justify-between px-2 py-1 bg-slate-900/95 border-b border-slate-800">
          <span className="text-[10px] font-extrabold font-cartoon text-amber-300 tracking-wide uppercase">
            {title}
          </span>
          <button
            type="button"
            id="btn-close-fail-meme"
            onClick={onClose}
            aria-label="Close meme"
            className="p-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Small Floating Meme Video */}
        <div className="relative aspect-video w-full bg-black">
          <video
            ref={videoRef}
            src={videoSrc}
            playsInline
            autoPlay
            preload="auto"
            className="w-full h-full object-cover block"
          />

          {needsSoundTap && (
            <button
              type="button"
              onClick={handleEnableSound}
              className="absolute inset-0 flex items-center justify-center bg-black/45 text-white font-cartoon text-xs font-extrabold gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>TAP FOR SOUND</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
