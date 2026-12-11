import React from 'react';
import { Play, RotateCcw, Grid, Home } from 'lucide-react';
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
  onResume,
  onRestart,
  onLevelSelect,
  onHome,
}) => {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in select-none">
      <div className="w-full max-w-xs min-[480px]:max-w-md max-h-full overflow-y-auto touch-pan-y bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-slate-700 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col items-center text-center gap-2.5 sm:gap-3">
        <div>
          <h2 className="text-xl sm:text-3xl font-extrabold font-cartoon text-white leading-tight">
            GAME PAUSED
          </h2>
          <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">
            Level {levelNumber}
          </span>
        </div>

        <button
          id="btn-pause-resume"
          onClick={() => {
            soundManager.playButtonClick();
            onResume();
          }}
          className="game-btn w-full py-2.5 sm:py-3 px-4 bg-gradient-to-b from-emerald-400 to-emerald-600 text-white font-cartoon text-base sm:text-xl font-extrabold rounded-2xl border-2 border-emerald-700 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Play className="w-5 h-5 fill-white" />
          <span>RESUME</span>
        </button>

        <div className="w-full grid grid-cols-1 min-[480px]:grid-cols-3 gap-2">
          <button
            id="btn-pause-restart"
            onClick={() => {
              soundManager.playButtonClick();
              onRestart();
            }}
            className="game-btn py-2 px-3 bg-amber-500 hover:bg-amber-400 text-white font-cartoon text-xs sm:text-sm font-bold rounded-xl border border-amber-600 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>RESTART</span>
          </button>

          <button
            id="btn-pause-levels"
            onClick={() => {
              soundManager.playButtonClick();
              onLevelSelect();
            }}
            className="game-btn py-2 px-3 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-xs sm:text-sm font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-1.5 cursor-pointer"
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
            className="game-btn py-2 px-3 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-xs sm:text-sm font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>MENU</span>
          </button>
        </div>
      </div>
    </div>
  );
};
