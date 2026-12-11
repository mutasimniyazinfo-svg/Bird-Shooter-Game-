import React, { useState } from 'react';
import { X, Lock, Star, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { LevelProgress } from '../types';
import { soundManager } from '../audio/soundManager';

interface LevelSelectModalProps {
  currentLevel: number;
  highestUnlockedLevel: number;
  progressList: LevelProgress[];
  onSelectLevel: (levelNum: number) => void;
  onClose: () => void;
}

export const LevelSelectModal: React.FC<LevelSelectModalProps> = ({
  currentLevel,
  highestUnlockedLevel,
  progressList,
  onSelectLevel,
  onClose
}) => {
  const [page, setPage] = useState(Math.floor((currentLevel - 1) / 20));
  const levelsPerPage = 20;
  const startLevel = page * levelsPerPage + 1;
  const endLevel = startLevel + levelsPerPage - 1;

  // Build progress map for quick lookup
  const progressMap = new Map<number, LevelProgress>();
  progressList.forEach((p) => progressMap.set(p.levelNumber, p));

  const biomes = ['Field (Meadow)', 'Desert (Sahara)', 'Forest (Deep Woods)', 'Snow (Arctic)', 'City (Twilight)', 'Space (Cosmos)'];

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg max-h-full bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-slate-700 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-1.5 border-b border-slate-700 shrink-0">
          <h2 className="text-lg sm:text-2xl font-extrabold font-cartoon text-white flex items-center gap-2">
            <span>SELECT LEVEL</span>
          </h2>
          <button
            id="btn-close-level-select"
            onClick={() => {
              soundManager.playButtonClick();
              onClose();
            }}
            className="p-1.5 sm:p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode & Biome indicator for current page */}
        <div className="flex items-center justify-between my-1.5 px-1 text-xs text-slate-400 font-bold uppercase tracking-wider shrink-0">
          <span className="flex items-center gap-1.5">
            <span>Levels {startLevel} – {endLevel}</span>
            {page === 1 && (
              <span className="px-1.5 py-0.5 text-[10px] rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40">
                HARD MODE
              </span>
            )}
            {page === 2 && (
              <span className="px-1.5 py-0.5 text-[10px] rounded-md bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40">
                EXTREME
              </span>
            )}
            {page >= 3 && (
              <span className="px-1.5 py-0.5 text-[10px] rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/40">
                ENDLESS
              </span>
            )}
          </span>
          <span className="text-amber-400 font-cartoon">
            Biome: {biomes[Math.floor((startLevel - 1) / 4) % biomes.length]}
          </span>
        </div>

        {/* Level Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-5 gap-2 py-1 overflow-y-auto touch-pan-y flex-1 min-h-0 custom-scrollbar">
          {Array.from({ length: levelsPerPage }, (_, i) => startLevel + i).map((lvl) => {
            const isUnlocked = lvl <= highestUnlockedLevel;
            const isCurrent = lvl === currentLevel;
            const isHardTier = lvl >= 21 && lvl <= 40;
            const isExtremeTier = lvl >= 41 && lvl <= 60;
            const isBoss = lvl % 10 === 0 && lvl <= 60;
            const progress = progressMap.get(lvl);
            const stars = progress?.stars || 0;

            return (
              <button
                key={lvl}
                id={`btn-select-level-${lvl}`}
                disabled={!isUnlocked}
                onClick={() => {
                  if (isUnlocked) {
                    soundManager.playButtonClick();
                    onSelectLevel(lvl);
                  }
                }}
                className={`game-btn relative aspect-square rounded-2xl flex flex-col items-center justify-center p-1 border-2 transition-all ${
                  isCurrent
                    ? 'bg-gradient-to-b from-amber-400 to-amber-600 border-amber-300 text-slate-950 shadow-lg scale-105'
                    : isUnlocked
                    ? isExtremeTier
                      ? 'bg-gradient-to-b from-fuchsia-600 to-purple-800 border-fuchsia-400 text-white hover:brightness-110'
                      : isHardTier
                      ? 'bg-gradient-to-b from-rose-500 to-rose-700 border-rose-400 text-white hover:brightness-110'
                      : 'bg-gradient-to-b from-sky-500 to-sky-700 border-sky-400 text-white hover:brightness-110'
                    : 'bg-slate-800/60 border-slate-700 text-slate-600 opacity-60 cursor-not-allowed'
                }`}
              >
                {isBoss && (
                  <span className="absolute -top-1.5 right-1 px-1 py-0.2 bg-amber-400 text-slate-950 text-[8px] font-extrabold rounded uppercase shadow">
                    BOSS
                  </span>
                )}
                {isUnlocked ? (
                  <>
                    <span className="font-cartoon text-lg sm:text-xl font-extrabold leading-none mb-1">
                      {lvl}
                    </span>
                    {/* Stars row */}
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-3 h-3 ${
                            s <= stars
                              ? 'fill-amber-300 text-amber-300'
                              : 'fill-slate-900/30 text-slate-900/40'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  <Lock className="w-5 h-5 text-slate-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-700 mt-2">
          <button
            id="btn-prev-page"
            disabled={page === 0}
            onClick={() => {
              soundManager.playButtonClick();
              setPage((p) => Math.max(0, p - 1));
            }}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 text-xs font-bold rounded-xl"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>PREV</span>
          </button>

          <span className="text-xs font-bold text-slate-400">
            PAGE {page + 1} {page === 1 ? '• HARD' : page === 2 ? '• EXTREME' : page >= 3 ? '• ENDLESS' : ''}
          </span>

          <button
            id="btn-next-page"
            onClick={() => {
              soundManager.playButtonClick();
              setPage((p) => p + 1);
            }}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl"
          >
            <span>NEXT</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
