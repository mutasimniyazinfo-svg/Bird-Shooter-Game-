import React, { useEffect, useState } from 'react';
import { RotateCcw, Pause, Eye, Maximize2, Minimize2 } from 'lucide-react';
import { BirdData, GameSettings, LevelConfig } from '../types';
import { soundManager } from '../audio/soundManager';
import { isFullscreenActive, toggleLandscapeFullscreen } from '../utils/fullscreen';

interface GameHUDProps {
  levelConfig: LevelConfig | null;
  score: number;
  highScore: number;
  bottlesBroken: number;
  totalBottles: number;
  currentBird: BirdData | null;
  availableBirds: BirdData[];
  settings: GameSettings;
  onPause: () => void;
  onRestart: () => void;
  onHome: () => void;
  onToggleTrajectory: () => void;
  onToggleSound: () => void;
  onResetCamera: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  levelConfig,
  score,
  highScore,
  bottlesBroken,
  totalBottles,
  currentBird,
  availableBirds,
  settings,
  onPause,
  onRestart,
  onHome,
  onToggleTrajectory,
  onToggleSound,
  onResetCamera
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(isFullscreenActive());
    onFsChange();
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  const allRemainingBirds = [
    ...(currentBird ? [currentBird] : []),
    ...availableBirds
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-1.5 min-[480px]:p-2.5 sm:p-4 select-none">
      {/* Top Header Bar */}
      <div className="w-full flex items-start justify-between gap-1.5 sm:gap-2">
        {/* Left Side: Level & Target Bottles */}
        <div className="flex flex-row sm:flex-col items-center sm:items-start gap-1 sm:gap-1.5 pointer-events-auto min-w-0">
          {/* Level Badge */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-900/92 px-2 py-1 sm:px-3.5 sm:py-1.5 rounded-2xl border border-slate-700 shadow-md">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-amber-400 font-cartoon shrink-0">
              LVL {levelConfig?.levelNumber || 1}
            </span>
            <span className="hidden md:inline text-xs text-slate-300 font-semibold truncate max-w-[200px]">
              {levelConfig?.title}
            </span>
          </div>

          {/* Bottles Target Counter */}
          <div className="flex items-center gap-1.5 bg-emerald-950/92 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-2xl border border-emerald-600/50 shadow-md">
            <span className="text-sm sm:text-base">🍾</span>
            <span className="text-[11px] sm:text-xs font-bold text-emerald-300 font-cartoon">
              <span className="hidden sm:inline">BOTTLES: </span>
              <span className="text-white text-xs sm:text-sm">{bottlesBroken}</span> / {totalBottles}
            </span>
          </div>
        </div>

        {/* Center: Score Board */}
        <div className="flex flex-col items-center bg-slate-900/92 px-3 py-1 sm:px-4 sm:py-1.5 rounded-2xl border border-slate-700 shadow-md shrink-0">
          <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-slate-400">SCORE</span>
          <span className="font-cartoon text-lg sm:text-2xl font-extrabold text-amber-300 leading-tight">
            {score.toLocaleString()}
          </span>
        </div>

        {/* Right Side: Control Action Buttons */}
        <div className="flex items-center gap-1 sm:gap-1.5 pointer-events-auto shrink-0">
          <button
            id="btn-hud-trajectory"
            onClick={() => {
              soundManager.playButtonClick();
              onToggleTrajectory();
            }}
            className={`p-2 sm:p-2.5 rounded-2xl border transition-all active:scale-90 ${
              settings.showTrajectory
                ? 'bg-sky-500/95 text-white border-sky-400 shadow-md'
                : 'bg-slate-800/92 text-slate-400 border-slate-700'
            }`}
            title="Toggle Trajectory Line"
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            id="btn-hud-restart"
            onClick={() => {
              soundManager.playButtonClick();
              onRestart();
            }}
            className="p-2 sm:p-2.5 bg-amber-500/90 hover:bg-amber-500 text-white border border-amber-400 rounded-2xl shadow-md transition-all active:scale-90"
            title="Restart Level"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            id="btn-hud-fullscreen"
            data-no-auto-landscape="true"
            onClick={() => {
              soundManager.playButtonClick();
              void toggleLandscapeFullscreen().then(setIsFullscreen);
            }}
            className="p-2 sm:p-2.5 bg-slate-800/90 hover:bg-slate-700 text-white border border-slate-700 rounded-2xl shadow-md transition-all active:scale-90 cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Landscape'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            id="btn-hud-pause"
            onClick={() => {
              soundManager.playButtonClick();
              onPause();
            }}
            className="p-2 sm:p-2.5 bg-slate-800/90 hover:bg-slate-700 text-white border border-slate-700 rounded-2xl shadow-md transition-all active:scale-90 cursor-pointer"
            title="Pause Game"
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Bar: Remaining Birds Inventory & Slingshot Guide */}
      <div className="w-full flex items-end justify-between">
        {/* Birds Roster */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-900/90 px-2 py-1 sm:p-2 rounded-xl sm:rounded-2xl border border-slate-700 shadow-md pointer-events-auto">
          <span className="text-[10px] sm:text-xs font-bold text-slate-400 font-cartoon px-0.5 sm:px-1">BIRDS:</span>
          <div className="flex items-center gap-1 sm:gap-1.5">
            {allRemainingBirds.map((bird, idx) => (
              <div
                key={bird.id}
                className="relative w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-slate-900 flex items-center justify-center shadow-sm"
                style={{ backgroundColor: bird.color }}
                title={`${bird.name} (${bird.abilityName})`}
              >
                {/* Tiny eye icon */}
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-white rounded-full border border-slate-900 flex items-center justify-center">
                  <div className="w-1 h-1 bg-slate-900 rounded-full" />
                </div>
                {idx === 0 && (
                  <span className="absolute -top-1.5 -right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Touch Aiming Hint */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-900/85 px-3 py-1.5 rounded-full border border-slate-700 text-xs text-slate-300">
          <span>🎯 Drag bird back to shoot • Tap mid-air for ability</span>
        </div>
      </div>
    </div>
  );
};
