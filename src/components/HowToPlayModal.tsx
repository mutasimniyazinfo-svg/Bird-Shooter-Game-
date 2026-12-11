import React from 'react';
import { X, Target, Zap, Sparkles, Bomb } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

interface HowToPlayModalProps {
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onClose }) => {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in select-none">
      <div className="w-full max-w-md min-[480px]:max-w-lg bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-slate-700 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-2xl flex flex-col max-h-full">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-700 shrink-0">
          <h2 className="text-lg sm:text-2xl font-extrabold font-cartoon text-white flex items-center gap-2">
            <span>HOW TO PLAY</span>
          </h2>
          <button
            id="btn-close-howto"
            onClick={() => {
              soundManager.playButtonClick();
              onClose();
            }}
            className="p-1.5 sm:p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Scroll */}
        <div className="flex flex-col gap-3 py-2.5 overflow-y-auto touch-pan-y flex-1 min-h-0 custom-scrollbar text-slate-300 text-sm">
          {/* Controls section */}
          <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
            <h3 className="font-cartoon font-extrabold text-amber-400 text-base mb-1.5 flex items-center gap-1.5">
              <Target className="w-4 h-4" />
              <span>Controls & Aiming</span>
            </h3>
            <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
              <li><strong className="text-white">Touch & Drag</strong> the bird in the slingshot backwards to set launch power and angle.</li>
              <li>Follow the <strong className="text-amber-300">Trajectory Line</strong> to predict flight path and gravity arc.</li>
              <li><strong className="text-white">Release</strong> to launch the bird towards the targets!</li>
              <li><strong className="text-emerald-400">Tap Screen</strong> while bird is flying in mid-air to activate special abilities.</li>
            </ul>
          </div>

          {/* Birds Roster */}
          <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
            <h3 className="font-cartoon font-extrabold text-amber-400 text-base mb-2 flex items-center gap-1.5">
              <Zap className="w-4 h-4" />
              <span>Bird Heroes & Powers</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2.5 p-2 bg-slate-900 rounded-xl border border-slate-800">
                <div className="w-8 h-8 rounded-full bg-red-500 border-2 border-slate-900 flex-shrink-0 flex items-center justify-center text-xs">🐦</div>
                <div>
                  <div className="font-bold text-red-400">Pip the Swift</div>
                  <div className="text-[11px] text-slate-400">Standard direct impact strike.</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 bg-slate-900 rounded-xl border border-slate-800">
                <div className="w-8 h-8 rounded-full bg-amber-500 border-2 border-slate-900 flex-shrink-0 flex items-center justify-center text-xs">⚡</div>
                <div>
                  <div className="font-bold text-amber-400">Dash the Comet</div>
                  <div className="text-[11px] text-slate-400">Tap mid-air for 2.5x Turbo Boost!</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 bg-slate-900 rounded-xl border border-slate-800">
                <div className="w-8 h-8 rounded-full bg-cyan-500 border-2 border-slate-900 flex-shrink-0 flex items-center justify-center text-xs">✨</div>
                <div>
                  <div className="font-bold text-cyan-400">Trio the Splitter</div>
                  <div className="text-[11px] text-slate-400">Tap mid-air to split into 3 birds!</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 bg-slate-900 rounded-xl border border-slate-800">
                <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-slate-900 flex-shrink-0 flex items-center justify-center text-xs">💥</div>
                <div>
                  <div className="font-bold text-purple-400">Kaboom the Heavy</div>
                  <div className="text-[11px] text-slate-400">Creates massive blast shockwave.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Targets & Obstacles */}
          <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800">
            <h3 className="font-cartoon font-extrabold text-amber-400 text-base mb-1.5 flex items-center gap-1.5">
              <Bomb className="w-4 h-4" />
              <span>Targets & TNT Barrels</span>
            </h3>
            <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
              <li><strong className="text-emerald-300">Glass Bottles:</strong> Smash every bottle to win the level!</li>
              <li><strong className="text-red-400">Explosive Bottles & TNT:</strong> Trigger chain reaction blasts to crumble large fortresses.</li>
              <li><strong className="text-amber-300">3 Stars Rating:</strong> Finish levels using fewer birds for maximum star ratings.</li>
            </ul>
          </div>
        </div>

        {/* Close Button */}
        <button
          id="btn-howto-gotit"
          onClick={() => {
            soundManager.playButtonClick();
            onClose();
          }}
          className="game-btn w-full py-3 bg-gradient-to-b from-emerald-400 to-emerald-600 text-white font-cartoon text-lg font-extrabold rounded-2xl border-2 border-emerald-700 shadow-md mt-2"
        >
          GOT IT, LET'S PLAY!
        </button>
      </div>
    </div>
  );
};
