import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Play, RotateCcw, Grid, Trophy, Sparkles, Star } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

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
    // Trigger confetti bursts
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Play star sounds in staggered sequence
    for (let i = 0; i < stars; i++) {
      setTimeout(() => {
        soundManager.playStarSound(i);
      }, 300 + i * 250);
    }
  }, [stars]);

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm max-h-[92dvh] overflow-y-auto bg-gradient-to-b from-slate-800 to-slate-900 border-4 border-amber-400 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center relative">
        {/* Top Badge */}
        <div className="bg-amber-400 text-amber-950 font-cartoon font-extrabold px-5 py-1 rounded-full text-xs sm:text-sm shadow-md uppercase tracking-wider mb-1">
          Level {levelNumber} Cleared!
        </div>

        <h2 className="text-3xl font-extrabold font-cartoon text-white mt-1 mb-2 drop-shadow-md">
          VICTORY!
        </h2>

        {/* 3 Animated Star Badges */}
        <div className="flex items-center justify-center gap-3 my-3">
          {[1, 2, 3].map((starNum) => {
            const isEarned = starNum <= stars;
            return (
              <div
                key={starNum}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 transform ${
                  isEarned
                    ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-amber-200 text-amber-950 scale-110 shadow-lg'
                    : 'bg-slate-800/80 border-slate-700 text-slate-600 scale-90 opacity-50'
                }`}
              >
                <Star className={`w-8 h-8 ${isEarned ? 'fill-amber-950 text-amber-950' : 'fill-slate-600 text-slate-600'}`} />
              </div>
            );
          })}
        </div>

        {/* Score & Performance Card */}
        <div className="w-full bg-slate-950/60 rounded-2xl p-4 my-3 border border-slate-800 flex flex-col gap-2 text-sm">
          <div className="flex items-center justify-between text-slate-400">
            <span>Bottles Smashed:</span>
            <span className="text-emerald-400 font-bold font-cartoon">{bottlesBroken} 🍾</span>
          </div>
          <div className="flex items-center justify-between text-slate-400">
            <span>Birds Launched:</span>
            <span className="text-sky-400 font-bold font-cartoon">{birdsUsed}</span>
          </div>
          <div className="h-[1px] bg-slate-800 my-1" />
          <div className="flex items-center justify-between">
            <span className="text-slate-300 font-bold">Total Score:</span>
            <span className="text-amber-300 text-2xl font-extrabold font-cartoon">
              {score.toLocaleString()}
            </span>
          </div>

          {isNewHighScore && (
            <div className="flex items-center justify-center gap-1.5 bg-amber-500/20 text-amber-300 py-1 px-3 rounded-xl border border-amber-500/40 text-xs font-bold font-cartoon">
              <Trophy className="w-3.5 h-3.5" />
              <span>NEW HIGH SCORE!</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="w-full flex flex-col gap-2.5 mt-2">
          <button
            id="btn-win-next-level"
            onClick={() => {
              soundManager.playButtonClick();
              onNextLevel();
            }}
            className="game-btn w-full py-3.5 px-4 bg-gradient-to-b from-emerald-400 to-emerald-600 text-white font-cartoon text-xl font-extrabold rounded-2xl border-2 border-emerald-700 shadow-md flex items-center justify-center gap-2"
          >
            <Play className="w-6 h-6 fill-white" />
            <span>NEXT LEVEL</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              id="btn-win-replay"
              onClick={() => {
                soundManager.playButtonClick();
                onReplay();
              }}
              className="game-btn py-2.5 px-3 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-sm font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>REPLAY</span>
            </button>

            <button
              id="btn-win-levels"
              onClick={() => {
                soundManager.playButtonClick();
                onLevelSelect();
              }}
              className="game-btn py-2.5 px-3 bg-slate-700 hover:bg-slate-600 text-white font-cartoon text-sm font-bold rounded-xl border border-slate-600 flex items-center justify-center gap-1.5"
            >
              <Grid className="w-4 h-4" />
              <span>LEVELS</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
