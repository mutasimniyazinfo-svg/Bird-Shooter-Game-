import React, { useEffect, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

interface InterstitialAdModalProps {
  onContinue: () => void;
}

const AD_WAIT_SECONDS = 5;

export const InterstitialAdModal: React.FC<InterstitialAdModalProps> = ({ onContinue }) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(AD_WAIT_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [secondsLeft]);

  const canContinue = secondsLeft <= 0;

  return (
    <div
      data-no-auto-landscape="true"
      className="fixed inset-0 z-[70] flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/92 backdrop-blur-sm"
    >
      <div className="w-full max-w-md max-h-[94dvh] flex flex-col bg-slate-900 border-2 border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
        {/* Compact Header Bar: Label + 5s Countdown / Continue Button */}
        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-slate-950 border-b border-slate-800 shrink-0">
          <span className="text-xs font-bold tracking-wider uppercase text-slate-400">
            Sponsored Ad
          </span>

          {canContinue ? (
            <button
              id="btn-ad-continue"
              type="button"
              data-no-auto-landscape="true"
              onClick={() => {
                soundManager.playButtonClick();
                onContinue();
              }}
              className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-cartoon text-sm font-extrabold rounded-xl shadow-md active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>CONTINUE</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="px-3.5 py-1.5 bg-slate-800 text-amber-300 font-cartoon text-sm font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 whitespace-nowrap tabular-nums">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Wait {secondsLeft}s</span>
            </div>
          )}
        </div>

        {/* Adsterra Native / Banner Slot */}
        <div className="relative w-full h-[240px] sm:h-[260px] max-h-[64dvh] bg-slate-900 flex items-center justify-center overflow-hidden p-2">
          <span className="text-xs font-semibold text-slate-600 select-none pointer-events-none">
            Loading ad...
          </span>
          <iframe
            src="/ad-interstitial.html"
            title="Sponsored Break"
            className="absolute inset-0 w-full h-full border-0 block"
          />
        </div>
      </div>
    </div>
  );
};
