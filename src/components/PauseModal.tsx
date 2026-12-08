import React from 'react';
import { Play, RotateCcw, Grid, Home, Volume2, VolumeX } from 'lucide-react';
import { GameSettings } from '../types';
import { soundManager } from '../audio/soundManager';

interface PauseModalProps {
  levelNumber: number;
  settings: GameSettings;
  onResume: () => void;
  onRestart: () => void;
  onLevelSelect: () => void;
  onHome: () => void;
  onToggleSound: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  levelNumber,
  settings,
  onResume,
  onRestart,
  onLevelSelect,
  onHome,
  onToggleSound
}) => {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in select-none">
      <div className="w-full max-w-xs max-h-[92dvh] overflow-y-auto bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-slate-700 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center gap-3">
        <h2 className="text-3xl font-extrabold font-cartoon text-white mb-2">
          GAME PAUSED
        </h2>
        <span className="text-xs text-amber-400 font-bold uppercase tracking-wider -mt-3 mb-2">
          Level {levelNumber}
        </span>

        {/* Buttons */}
        <button
          id="btn-pause-resume"
          onClick={() => {
            soundManager.playButtonClick();
            onResume();
          }}
          className="game-btn w-full py-3.5 px-4 bg-gradient-to-b from-emerald-400 to-emerald-600 text-white font-cartoon text-xl font-extrabold rounded-2xl border-2 border-emerald-700 flex items-center justify-center gap-2"
        >
          <Play className="w-5 h-5 fill-white" />
          <span>RESUME</span>
        </button>

        <button
          id="btn-pause-restart"
          onClick={() => {
            soundManager.playButtonClick();
            onRestart();
          }}
          className="game-btn w-full py-2.5 px-4 bg-amber-500 hover:bg-amber-400 text-white font-cartoon text-base font-bold rounded-xl border border-amber-600 flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>RESTART LEVEL</span>
        </button>

        <button
          id="btn-pause-levels"
          onClick={() => {
            soundManager.playButtonClick();
            onLevelSelect();
          }}
          className="game-btn w-full py-2.5 px-4 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-base font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-2"
        >
          <Grid className="w-4 h-4" />
          <span>LEVELS</span>
        </button>

        <button
          id="btn-pause-home"
          onClick={() => {
            soundManager.playButtonClick();
            onHome();
          }}
          className="game-btn w-full py-2.5 px-4 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-base font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>MAIN MENU</span>
        </button>
      </div>
    </div>
  );
};
