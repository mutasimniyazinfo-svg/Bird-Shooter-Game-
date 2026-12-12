import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Play, RotateCcw, Grid, Trophy, Star } from 'lucide-react';
import { soundManager } from '../audio/soundManager';
import { WinClapAnimal } from './WinClapAnimal';

interface LevelWinModalProps {
  levelNumber: number;
  score: number;
  stars: number;
  bottlesBroken: number;
  birdsUsed: number;
  isNewHighScore: boolean;
  onNextLevel: () => void;
  onReplay: () => void;
  onLevelSelect: () => void;
}

export const LevelWinModal: React.FC<LevelWinModalProps> = ({
  levelNumber,
  score,
  stars,
  bottlesBroken,
  birdsUsed,
  isNewHighScore,
  onNextLevel,
  onReplay,
  onLevelSelect
}) => {
  useEffect(() => {
    soundManager.playVictory();
    soundManager.playApplause();
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 }
    });

    for (let i = 0; i < stars; i++) {
      setTimeout(() => {
        soundManager.playStarSound(i);
      }, 300 + i * 250);
    }
  }, [stars]);

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm min-[480px]:max-w-xl max-h-full overflow-y-auto touch-pan-y bg-gradient-to-b from-slate-800 to-slate-900 border-3 sm:border-4 border-amber-400 rounded-2xl sm:rounded-3xl p-3 min-[480px]:p-4 shadow-2xl grid grid-cols-1 min-[480px]:grid-cols-2 gap-2.5 min-[480px]:gap-4 items-center text-center">
        {/* Left Column: Badge, Title, Clapping Animal & Stars */}
        <div className="flex flex-col items-center justify-center">
          <div className="bg-amber-400 text-amber-950 font-cartoon font-extrabold px-3 py-0.5 rounded-full text-[11px] shadow-md uppercase tracking-wider mb-0.5">
            Level {levelNumber} Cleared!
          </div>

          <h2 className="text-xl min-[480px]:text-2xl sm:text-3xl font-extrabold font-cartoon text-white drop-shadow-md leading-tight">
            VICTORY!
          </h2>

          <div className="flex items-center justify-center gap-3 mt-1.5">
            <WinClapAnimal levelNumber={levelNumber} />

            <div className="flex flex-col items-center gap-1.5">
              {/* 3 Star Badges */}
              <div className="flex items-center justify-center gap-1.5">
                {[1, 2, 3].map((starNum) => {
                  const isEarned = starNum <= stars;
                  return (
                    <div
                      key={starNum}
                      className={`w-8 h-8 min-[480px]:w-9 min-[480px]:h-9 rounded-xl flex items-center justify-center border-2 transition-all duration-500 transform ${
                        isEarned
                          ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-amber-200 text-amber-950 scale-105 shadow-lg'
                          : 'bg-slate-800/80 border-slate-700 text-slate-600 scale-90 opacity-50'
                      }`}
                    >
                      <Star className={`w-4 h-4 min-[480px]:w-5 min-[480px]:h-5 ${isEarned ? 'fill-amber-950 text-amber-950' : 'fill-slate-600 text-slate-600'}`} />
                    </div>
                  );
                })}
              </div>

              {isNewHighScore && (
                <div className="flex items-center justify-center gap-1 bg-amber-500/20 text-amber-300 py-0.5 px-2 rounded-xl border border-amber-500/40 text-[10px] font-bold font-cartoon">
                  <Trophy className="w-3 h-3" />
                  <span>NEW HIGH SCORE!</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Stats & Action Buttons */}
        <div className="flex flex-col gap-2 w-full">
          <div className="w-full bg-slate-950/60 rounded-xl sm:rounded-2xl p-2.5 border border-slate-800 flex flex-col gap-1 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Bottles Smashed:</span>
              <span className="text-emerald-400 font-bold font-cartoon">{bottlesBroken} 🍾</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Birds Launched:</span>
              <span className="text-sky-400 font-bold font-cartoon">{birdsUsed}</span>
            </div>
            <div className="h-[1px] bg-slate-800 my-0.5" />
            <div className="flex items-center justify-between">
              <span className="text-slate-300 font-bold">Total Score:</span>
              <span className="text-amber-300 text-lg min-[480px]:text-xl font-extrabold font-cartoon">
                {score.toLocaleString()}
              </span>
            </div>
          </div>

          <button
            id="btn-win-next-level"
            onClick={() => {
              soundManager.playButtonClick();
              onNextLevel();
            }}
            className="game-btn w-full py-2 min-[480px]:py-2.5 px-4 bg-gradient-to-b from-emerald-400 to-emerald-600 text-white font-cartoon text-base min-[480px]:text-lg font-extrabold rounded-xl min-[480px]:rounded-2xl border-2 border-emerald-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 min-[480px]:w-5 min-[480px]:h-5 fill-white" />
            <span>NEXT LEVEL</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              id="btn-win-replay"
              onClick={() => {
                soundManager.playButtonClick();
                onReplay();
              }}
              className="game-btn py-1.5 min-[480px]:py-2 px-3 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-xs font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>REPLAY</span>
            </button>

            <button
              id="btn-win-levels"
              onClick={() => {
                soundManager.playButtonClick();
                onLevelSelect();
              }}
              className="game-btn py-1.5 min-[480px]:py-2 px-3 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-xs font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Grid className="w-3.5 h-3.5" />
              <span>LEVELS</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
