import React, { useEffect } from 'react';
import { RotateCcw, Grid } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

interface LevelFailModalProps {
  levelNumber: number;
  bottlesRemaining: number;
  totalBottles: number;
  suppressDefeatSound?: boolean;
  onRetry: () => void;
  onLevelSelect: () => void;
}

export const LevelFailModal: React.FC<LevelFailModalProps> = ({
  levelNumber,
  bottlesRemaining,
  totalBottles,
  suppressDefeatSound = false,
  onRetry,
  onLevelSelect
}) => {
  useEffect(() => {
    if (!suppressDefeatSound) {
      soundManager.playDefeat();
    }
  }, [suppressDefeatSound]);
  const tips = [
    '💡 Aim for lower structural supports to trigger a domino collapse!',
    '💡 Tap Dash (Yellow Bird) mid-air to break heavy wood and stone!',
    '💡 Tap Trio (Blue Bird) mid-air to split and hit spread-out targets!',
    '💡 Hit explosive TNT barrels to trigger huge shockwave damage!',
    '💡 Drag slingshot further back to increase launch power and velocity!'
  ];
  const tip = tips[levelNumber % tips.length];

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm min-[480px]:max-w-lg max-h-full overflow-y-auto touch-pan-y bg-gradient-to-b from-slate-800 to-slate-900 border-3 sm:border-4 border-rose-500 rounded-2xl sm:rounded-3xl p-3 min-[480px]:p-4 shadow-2xl grid grid-cols-1 min-[480px]:grid-cols-2 gap-2.5 min-[480px]:gap-4 items-center text-center">
        {/* Left Column */}
        <div className="flex flex-col items-center">
          <div className="bg-rose-500 text-white font-cartoon font-extrabold px-3 py-0.5 rounded-full text-[11px] shadow-md uppercase tracking-wider mb-1.5">
            Level {levelNumber}
          </div>

          <div className="w-10 h-10 min-[480px]:w-12 min-[480px]:h-12 rounded-full bg-rose-500/20 border-2 border-rose-500 flex items-center justify-center text-xl min-[480px]:text-2xl mb-1">
            🥺
          </div>

          <h2 className="text-xl min-[480px]:text-2xl font-extrabold font-cartoon text-white mb-0.5 leading-tight">
            OUT OF BIRDS!
          </h2>
          <p className="text-slate-400 text-xs font-medium">
            {bottlesRemaining} of {totalBottles} bottles still standing.
          </p>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-2 w-full">
          <div className="w-full bg-slate-950/60 rounded-xl sm:rounded-2xl p-2.5 border border-slate-800 text-left">
            <div className="flex items-start gap-2 text-xs text-amber-300 font-medium">
              <span>{tip}</span>
            </div>
          </div>

          <button
            id="btn-fail-retry"
            onClick={() => {
              soundManager.playButtonClick();
              onRetry();
            }}
            className="game-btn w-full py-2 min-[480px]:py-2.5 px-4 bg-gradient-to-b from-rose-500 to-rose-700 text-white font-cartoon text-base min-[480px]:text-lg font-extrabold rounded-xl min-[480px]:rounded-2xl border-2 border-rose-800 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 min-[480px]:w-5 min-[480px]:h-5" />
            <span>RETRY LEVEL</span>
          </button>

          <button
            id="btn-fail-levels"
            onClick={() => {
              soundManager.playButtonClick();
              onLevelSelect();
            }}
            className="game-btn w-full py-1.5 min-[480px]:py-2 px-4 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-xs font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Grid className="w-3.5 h-3.5" />
            <span>SELECT LEVEL</span>
          </button>
        </div>
      </div>
    </div>
  );
};
