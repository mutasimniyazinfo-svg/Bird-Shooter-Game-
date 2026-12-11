import React, { useState, useEffect } from 'react';
import { Play, Grid, Settings, HelpCircle, Trophy, Volume2, VolumeX, Sparkles, Zap, Flame, Target, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { GameSettings, LevelProgress } from '../types';
import { soundManager } from '../audio/soundManager';
import { PWAInstallButton } from './PWAInstallButton';
import { isFullscreenActive, toggleLandscapeFullscreen } from '../utils/fullscreen';

interface MainMenuProps {
  currentLevel: number;
  highScore: number;
  totalStars: number;
  progressList: LevelProgress[];
  settings: GameSettings;
  onPlay: () => void;
  onResetGame: () => void;
  onOpenLevelSelect: () => void;
  onOpenSettings: () => void;
  onOpenHowToPlay: () => void;
  onToggleSound: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  currentLevel,
  highScore,
  totalStars,
  settings,
  onPlay,
  onResetGame,
  onOpenLevelSelect,
  onOpenSettings,
  onOpenHowToPlay,
  onToggleSound
}) => {
  const [mascotPoked, setMascotPoked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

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

  const handlePokeMascot = () => {
    setMascotPoked(true);
    soundManager.playBirdChirp();
    setTimeout(() => setMascotPoked(false), 400);
  };

  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-between gap-1.5 sm:gap-2 p-2.5 sm:p-4 md:p-6 bg-gradient-to-b from-sky-400 via-sky-300 to-amber-200 overflow-y-auto touch-pan-y overflow-x-hidden select-none">
      {/* Background Animated Clouds & Scenery */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-8 left-16 w-36 h-12 bg-white rounded-full blur-[1px] animate-pulse" />
        <div className="absolute top-16 right-24 w-52 h-16 bg-white rounded-full blur-[1px]" />
        <div className="absolute bottom-12 left-1/3 w-48 h-14 bg-white rounded-full blur-[1px]" />
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl" />
      </div>

      {/* Top Header Bar */}
      <div className="w-full flex items-center justify-between gap-2 z-10">
        {/* Left: Sound, Fullscreen & Install */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            id="btn-sound-toggle-menu"
            onClick={() => {
              soundManager.playButtonClick();
              onToggleSound();
            }}
            className="p-2 sm:p-2.5 bg-white/85 hover:bg-white backdrop-blur-md rounded-2xl shadow-md text-slate-800 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
            title="Toggle Sound"
          >
            {settings.soundEnabled ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />}
            <span className="hidden md:inline font-cartoon text-xs font-bold text-slate-700">
              {settings.soundEnabled ? 'AUDIO ON' : 'MUTED'}
            </span>
          </button>

          <button
            id="btn-fullscreen-menu"
            data-no-auto-landscape="true"
            onClick={() => {
              soundManager.playButtonClick();
              void toggleLandscapeFullscreen().then(setIsFullscreen);
            }}
            className="p-2 sm:p-2.5 bg-sky-900/75 hover:bg-sky-900 backdrop-blur-md text-white rounded-2xl shadow-md border border-white/20 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Landscape'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5" /> : <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />}
            <span className="hidden sm:inline font-cartoon text-xs font-bold">
              {isFullscreen ? 'EXIT FULL' : 'FULLSCREEN'}
            </span>
          </button>

          <PWAInstallButton />
        </div>

        {/* Right: Stars and High Score Badges */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="flex items-center gap-1 px-2.5 sm:px-3.5 py-1 sm:py-1.5 bg-amber-400/95 text-amber-950 font-bold rounded-2xl shadow-md border border-amber-300">
            <span className="text-sm sm:text-base">⭐</span>
            <span className="font-cartoon text-xs sm:text-base font-extrabold">{totalStars}</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 bg-white/90 text-slate-800 font-bold rounded-2xl shadow-md border border-slate-200">
            <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
            <span className="font-cartoon text-xs sm:text-base font-extrabold text-slate-900">
              {highScore.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Main Responsive Grid (Stacked on Portrait, 2-Column on Landscape/Desktop) */}
      <div className="w-full max-w-5xl mx-auto flex-1 grid grid-cols-1 min-[480px]:grid-cols-12 items-center gap-2.5 sm:gap-4 my-auto z-10 py-1">
        {/* Left Column: Animated Mascot & Logo */}
        <div className="min-[480px]:col-span-7 flex flex-col items-center min-[480px]:items-start text-center min-[480px]:text-left justify-center">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3.5 mb-1.5">
            {/* Interactive Animated Mascot */}
            <div
              onClick={handlePokeMascot}
              className={`relative cursor-pointer transition-transform duration-200 hover:scale-105 ${
                mascotPoked ? 'scale-90 rotate-12' : 'animate-soft-float'
              }`}
              title="Click me!"
            >
              <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-22 md:h-22 rounded-full bg-red-500 border-3 sm:border-4 border-slate-900 shadow-2xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute -bottom-2 w-14 sm:w-16 h-10 sm:h-12 bg-amber-100 rounded-full" />
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 bg-white border-2 border-slate-900 rounded-full flex items-center justify-center">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-slate-900 rounded-full relative">
                    <div className="w-1 h-1 bg-white rounded-full absolute top-0.5 left-0.5" />
                  </div>
                </div>
                <div className="absolute top-6 -right-1.5 sm:top-7 sm:-right-2 w-5 h-4 sm:w-6 sm:h-5 bg-amber-400 border-2 border-amber-700 rounded-r-full rotate-6" />
                <div className="absolute -top-1.5 left-3.5 sm:left-4 w-4 h-4 sm:w-5 sm:h-5 bg-red-600 border-2 border-slate-900 rounded-full" />
              </div>
            </div>

            <div>
              <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-widest bg-slate-900/80 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-400/40 shadow-sm">
                2D SLINGSHOT ADVENTURE
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white drop-shadow-[0_4px_0_rgba(15,23,42,0.85)] tracking-wide font-cartoon leading-none mt-1">
                BIRD SHOOTER
              </h1>
            </div>
          </div>

          <p className="text-slate-800 font-bold text-[11px] sm:text-xs md:text-sm tracking-wide bg-white/70 backdrop-blur-sm px-3 py-1 rounded-xl shadow-sm mb-2">
            Shatter bottles, trigger explosive TNT combos & conquer 60 handcrafted physics levels!
          </p>

          {/* Bird Squad Preview Badges */}
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-1.5 mt-0.5">
            <div className="flex items-center gap-1 px-2 py-0.5 bg-red-500/90 text-white font-cartoon text-[11px] font-bold rounded-xl border border-red-700 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span>Pip</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-400/95 text-amber-950 font-cartoon text-[11px] font-bold rounded-xl border border-amber-600 shadow-sm">
              <Zap className="w-3 h-3 text-amber-900" />
              <span>Dash</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-cyan-400/95 text-cyan-950 font-cartoon text-[11px] font-bold rounded-xl border border-cyan-600 shadow-sm">
              <Sparkles className="w-3 h-3 text-cyan-900" />
              <span>Trio</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-purple-600/90 text-white font-cartoon text-[11px] font-bold rounded-xl border border-purple-800 shadow-sm">
              <Flame className="w-3 h-3 text-amber-300" />
              <span>Kaboom</span>
            </div>
          </div>
        </div>

        {/* Right Column: Arcade Action Buttons */}
        <div className="min-[480px]:col-span-5 flex flex-col gap-2 sm:gap-2.5 max-w-sm mx-auto min-[480px]:max-w-none w-full">
          <button
            id="btn-play-game"
            onClick={() => {
              soundManager.playButtonClick();
              onPlay();
            }}
            className="game-btn w-full py-3 sm:py-4 px-5 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600 hover:from-emerald-300 hover:to-emerald-500 text-white font-cartoon text-xl sm:text-2xl font-extrabold rounded-3xl border-3 border-emerald-700 shadow-xl flex items-center justify-center gap-2.5 cursor-pointer group transition-all transform hover:scale-[1.02] active:scale-95"
          >
            <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-start leading-tight">
              <span className="text-lg sm:text-xl md:text-2xl">PLAY LEVEL {currentLevel}</span>
              <span className="text-[10px] text-emerald-100 font-semibold tracking-wider uppercase">
                Fullscreen Landscape
              </span>
            </div>
          </button>

          <div className="grid grid-cols-3 gap-2">
            <button
              id="btn-levels-menu"
              onClick={() => {
                soundManager.playButtonClick();
                onOpenLevelSelect();
              }}
              className="game-btn py-2 sm:py-2.5 px-2 bg-gradient-to-b from-sky-400 to-sky-600 hover:from-sky-300 hover:to-sky-500 text-white font-cartoon text-xs sm:text-sm font-bold rounded-2xl border-2 border-sky-700 flex flex-col items-center justify-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>LEVELS</span>
            </button>

            <button
              id="btn-settings-menu"
              onClick={() => {
                soundManager.playButtonClick();
                onOpenSettings();
              }}
              className="game-btn py-2 sm:py-2.5 px-2 bg-gradient-to-b from-purple-400 to-purple-600 hover:from-purple-300 hover:to-purple-500 text-white font-cartoon text-xs sm:text-sm font-bold rounded-2xl border-2 border-purple-700 flex flex-col items-center justify-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>SETTINGS</span>
            </button>

            <button
              id="btn-help-menu"
              onClick={() => {
                soundManager.playButtonClick();
                onOpenHowToPlay();
              }}
              className="game-btn py-2 sm:py-2.5 px-2 bg-gradient-to-b from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-white font-cartoon text-xs sm:text-sm font-bold rounded-2xl border-2 border-amber-700 flex flex-col items-center justify-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>HOW TO</span>
            </button>
          </div>

          {!confirmReset ? (
            <button
              id="btn-reset-game-menu"
              onClick={() => {
                soundManager.playButtonClick();
                setConfirmReset(true);
              }}
              className="game-btn w-full py-2 sm:py-2.5 px-4 bg-gradient-to-b from-rose-500 to-rose-700 hover:from-rose-400 hover:to-rose-600 text-white font-cartoon text-xs sm:text-sm font-extrabold rounded-2xl border-2 border-rose-800 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RESET GAME (START LEVEL 1)</span>
            </button>
          ) : (
            <div className="w-full bg-slate-900/95 border-2 border-rose-500 rounded-2xl p-2.5 shadow-xl flex flex-col gap-2">
              <p className="text-[11px] sm:text-xs font-bold text-rose-200 text-center">
                Reset all progress & start from Level 1?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  id="btn-confirm-reset-game"
                  onClick={() => {
                    soundManager.playButtonClick();
                    setConfirmReset(false);
                    onResetGame();
                  }}
                  className="game-btn py-1.5 px-2 bg-rose-600 hover:bg-rose-500 text-white font-cartoon text-xs font-extrabold rounded-xl border border-rose-400 cursor-pointer"
                >
                  YES, RESET
                </button>
                <button
                  id="btn-cancel-reset-game"
                  onClick={() => {
                    soundManager.playButtonClick();
                    setConfirmReset(false);
                  }}
                  className="game-btn py-1.5 px-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-cartoon text-xs font-bold rounded-xl border border-slate-600 cursor-pointer"
                >
                  CANCEL
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Footer Credit */}
      <div className="flex w-full items-center justify-center sm:justify-between text-[11px] sm:text-xs font-bold text-slate-700 z-10 bg-white/60 backdrop-blur-xs px-3 py-1 sm:px-4 sm:py-1.5 rounded-2xl border border-white/50">
        <span className="flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
          <span>
            Created by <strong className="text-slate-900 font-extrabold">Mutasim Niyaz</strong>
          </span>
        </span>
        <span className="hidden sm:inline text-slate-600">
          Slingshot Aim • Tap mid-air for Bird Abilities
        </span>
      </div>
    </div>
  );
};
