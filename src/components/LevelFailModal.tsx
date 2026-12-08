import React from 'react';
import { RotateCcw, Grid, AlertCircle, Lightbulb } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

interface LevelFailModalProps {
  levelNumber: number;
  bottlesRemaining: number;
  totalBottles: number;
  onRetry: () => void;
  onLevelSelect: () => void;
}

export const LevelFailModal: React.FC<LevelFailModalProps> = ({
  levelNumber,
  bottlesRemaining,
  totalBottles,
  onRetry,
  onLevelSelect
}) => {
  const tips = [
    '💡 Aim for lower structural supports to trigger a domino collapse!',
    '💡 Tap Dash (Yellow Bird) mid-air to break heavy wood and stone!',
    '💡 Tap Trio (Blue Bird) mid-air to split and hit spread-out targets!',
    '💡 Hit explosive TNT barrels to trigger huge shockwave damage!',
    '💡 Drag slingshot further back to increase launch power and velocity!'
  ];
  const tip = tips[levelNumber % tips.length];

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm bg-gradient-to-b from-slate-800 to-slate-900 border-4 border-rose-500 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center relative overflow-hidden">
        {/* Top Floating Badge */}
        <div className="absolute -top-3 bg-rose-500 text-white font-cartoon font-extrabold px-6 py-1 rounded-full text-sm shadow-md uppercase tracking-wider">
          Level {levelNumber}
        </div>

        {/* Sad Bird Icon */}
        <div className="w-16 h-16 rounded-full bg-rose-500/20 border-2 border-rose-500 flex items-center justify-center text-3xl mt-4 mb-2">
          🥺
        </div>

        <h2 className="text-3xl font-extrabold font-cartoon text-white mb-1">
          OUT OF BIRDS!
        </h2>
        <p className="text-slate-400 text-sm font-medium mb-3">
          {bottlesRemaining} of {totalBottles} bottles still standing.
        </p>

        {/* Tactical Tip Box */}
        <div className="w-full bg-slate-950/60 rounded-2xl p-3.5 my-2 border border-slate-800 text-left">
          <div className="flex items-start gap-2 text-xs text-amber-300 font-medium">
            <span>{tip}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full flex flex-col gap-2.5 mt-3">
          <button
            id="btn-fail-retry"
            onClick={() => {
              soundManager.playButtonClick();
              onRetry();
            }}
            className="game-btn w-full py-3.5 px-4 bg-gradient-to-b from-rose-500 to-rose-700 text-white font-cartoon text-xl font-extrabold rounded-2xl border-2 border-rose-800 shadow-md flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-6 h-6" />
            <span>RETRY LEVEL</span>
          </button>

          <button
            id="btn-fail-levels"
            onClick={() => {
              soundManager.playButtonClick();
              onLevelSelect();
            }}
            className="game-btn w-full py-2.5 px-4 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-sm font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-2"
          >
            <Grid className="w-4 h-4" />
            <span>SELECT LEVEL</span>
          </button>
        </div>
      </div>
    </div>
  );
};
