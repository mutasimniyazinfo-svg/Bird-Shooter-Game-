import React, { useState } from 'react';
import { Play, Grid, Settings, HelpCircle, Trophy, Volume2, VolumeX, Sparkles, Zap, Flame, Target } from 'lucide-react';
import { GameSettings, LevelProgress } from '../types';
import { soundManager } from '../audio/soundManager';
import { PWAInstallButton } from './PWAInstallButton';

interface MainMenuProps {
  currentLevel: number;
  highScore: number;
  totalStars: number;
  progressList: LevelProgress[];
  settings: GameSettings;
  onPlay: () => void;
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
  onOpenLevelSelect,
  onOpenSettings,
  onOpenHowToPlay,
  onToggleSound
}) => {
  const [mascotPoked, setMascotPoked] = useState(false);

  const handlePokeMascot = () => {
    setMascotPoked(true);
    soundManager.playBirdChirp();
    setTimeout(() => setMascotPoked(false), 400);
  };

  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-between gap-3 p-3 sm:p-5 md:p-6 bg-gradient-to-b from-sky-400 via-sky-300 to-amber-200 overflow-y-auto overflow-x-hidden select-none">
      {/* Background Animated Clouds & Scenery */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-8 left-16 w-36 h-12 bg-white rounded-full blur-[1px] animate-pulse" />
        <div className="absolute top-16 right-24 w-52 h-16 bg-white rounded-full blur-[1px]" />
        <div className="absolute bottom-12 left-1/3 w-48 h-14 bg-white rounded-full blur-[1px]" />
        {/* Floating background rays */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl" />
      </div>

      {/* Top 16:9 Header Bar */}
      <div className="w-full flex items-center justify-between z-10">
        {/* Left: Sound & Info badges */}
        <div className="flex items-center gap-2.5">
          <button
            id="btn-sound-toggle-menu"
            onClick={() => {
              soundManager.playButtonClick();
              onToggleSound();
            }}
            className="p-2.5 sm:p-3 bg-white/85 hover:bg-white backdrop-blur-md rounded-2xl shadow-md text-slate-800 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
            title="Toggle Sound"
          >
            {settings.soundEnabled ? <Volume2 className="w-5 h-5 text-sky-600" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
            <span className="hidden sm:inline font-cartoon text-xs font-bold text-slate-700">
              {settings.soundEnabled ? 'AUDIO ON' : 'MUTED'}
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-sky-900/60 backdrop-blur-md text-white font-cartoon text-xs font-bold rounded-2xl border border-white/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>HD ARCADE MODE</span>
          </div>

          <PWAInstallButton />
        </div>

        {/* Right: Stars and High Score Badges */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-400/95 text-amber-950 font-bold rounded-2xl shadow-md border border-amber-300">
            <span className="text-base sm:text-lg">⭐</span>
            <span className="font-cartoon text-sm sm:text-base font-extrabold">{totalStars}</span>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 hidden sm:inline">STARS</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 bg-white/90 text-slate-800 font-bold rounded-2xl shadow-md border border-slate-200">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="font-cartoon text-sm sm:text-base font-extrabold text-slate-900">
              {highScore.toLocaleString()}
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 hidden sm:inline">BEST</span>
          </div>
        </div>
      </div>

      {/* Main Responsive Grid (Stacked on Portrait, 2-Column on Landscape/Desktop) */}
      <div className="w-full max-w-5xl mx-auto flex-1 grid grid-cols-1 sm:grid-cols-12 items-center gap-4 my-auto z-10 py-1">
        
        {/* Left Column: Animated Mascot & Logo */}
        <div className="sm:col-span-7 flex flex-col items-center sm:items-start text-center sm:text-left justify-center">
          
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-2">
            {/* Interactive Animated Mascot */}
            <div
              onClick={handlePokeMascot}
              className={`relative cursor-pointer transition-transform duration-200 hover:scale-105 ${
                mascotPoked ? 'scale-90 rotate-12' : 'animate-soft-float'
              }`}
              title="Click me!"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-red-500 border-4 border-slate-900 shadow-2xl flex items-center justify-center relative overflow-hidden">
                {/* Belly */}
                <div className="absolute -bottom-2 w-16 sm:w-20 h-12 sm:h-14 bg-amber-100 rounded-full" />
                {/* Eye */}
                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 w-7 h-7 sm:w-8 sm:h-8 bg-white border-2 border-slate-900 rounded-full flex items-center justify-center">
                  <div className="w-3.5 h-3.5 bg-slate-900 rounded-full relative">
                    <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-0.5 left-0.5" />
                  </div>
                </div>
                {/* Beak */}
                <div className="absolute top-8 -right-2 sm:top-9 sm:-right-2 w-7 h-5 sm:w-8 sm:h-6 bg-amber-400 border-2 border-amber-700 rounded-r-full rotate-6" />
                {/* Feather Crest */}
                <div className="absolute -top-2 left-4 sm:left-5 w-5 h-5 sm:w-6 sm:h-6 bg-red-600 border-2 border-slate-900 rounded-full" />
              </div>
            </div>

            <div>
              <span className="inline-block text-[11px] sm:text-xs font-extrabold uppercase tracking-widest bg-slate-900/80 text-amber-300 px-3 py-0.5 rounded-full border border-amber-400/40 shadow-sm">
                2D SLINGSHOT ADVENTURE
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-[0_5px_0_rgba(15,23,42,0.85)] tracking-wide font-cartoon leading-none mt-1">
                BIRD SHOOTER
              </h1>
            </div>
          </div>

          <p className="text-slate-800 font-bold text-xs sm:text-sm tracking-wide bg-white/70 backdrop-blur-sm px-3.5 py-1 rounded-xl shadow-sm mb-3">
            Shatter bottles, trigger explosive TNT combos & conquer all 20 physics levels!
          </p>

          {/* Bird Squad Preview Badges */}
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-1.5 sm:gap-2 mt-1">
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-500/90 text-white font-cartoon text-[11px] sm:text-xs font-bold rounded-xl border border-red-700 shadow-sm">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white" />
              <span>Pip</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-400/95 text-amber-950 font-cartoon text-[11px] sm:text-xs font-bold rounded-xl border border-amber-600 shadow-sm">
              <Zap className="w-3 h-3 text-amber-900" />
              <span>Dash</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-cyan-400/95 text-cyan-950 font-cartoon text-[11px] sm:text-xs font-bold rounded-xl border border-cyan-600 shadow-sm">
              <Sparkles className="w-3 h-3 text-cyan-900" />
              <span>Trio</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-purple-600/90 text-white font-cartoon text-[11px] sm:text-xs font-bold rounded-xl border border-purple-800 shadow-sm">
              <Flame className="w-3 h-3 text-amber-300" />
              <span>Kaboom</span>
            </div>
          </div>
        </div>

        {/* Right Column: Arcade Action Buttons */}
        <div className="sm:col-span-5 flex flex-col gap-2.5 sm:gap-3 max-w-sm mx-auto sm:max-w-none w-full">
          
          {/* Main Giant Play Button */}
          <button
            id="btn-play-game"
            onClick={() => {
              soundManager.playButtonClick();
              onPlay();
            }}
            className="game-btn w-full py-4 sm:py-5 px-6 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600 hover:from-emerald-300 hover:to-emerald-500 text-white font-cartoon text-2xl sm:text-3xl font-extrabold rounded-3xl border-3 border-emerald-700 shadow-xl flex items-center justify-center gap-3 cursor-pointer group transition-all transform hover:scale-[1.02] active:scale-95"
          >
            <Play className="w-8 h-8 fill-white group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-start leading-tight">
              <span className="text-xl sm:text-2xl">PLAY LEVEL {currentLevel}</span>
              <span className="text-[10px] text-emerald-100 font-semibold tracking-wider uppercase">
                Tap to Start Mission
              </span>
            </div>
          </button>

          {/* Secondary Action Grid */}
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
            <button
              id="btn-levels-menu"
              onClick={() => {
                soundManager.playButtonClick();
                onOpenLevelSelect();
              }}
              className="game-btn py-3 px-2 bg-gradient-to-b from-sky-400 to-sky-600 hover:from-sky-300 hover:to-sky-500 text-white font-cartoon text-sm sm:text-base font-bold rounded-2xl border-2 border-sky-700 flex flex-col items-center justify-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <Grid className="w-5 h-5" />
              <span>LEVELS</span>
            </button>

            <button
              id="btn-settings-menu"
              onClick={() => {
                soundManager.playButtonClick();
                onOpenSettings();
              }}
              className="game-btn py-3 px-2 bg-gradient-to-b from-purple-400 to-purple-600 hover:from-purple-300 hover:to-purple-500 text-white font-cartoon text-sm sm:text-base font-bold rounded-2xl border-2 border-purple-700 flex flex-col items-center justify-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <Settings className="w-5 h-5" />
              <span>SETTINGS</span>
            </button>

            <button
              id="btn-help-menu"
              onClick={() => {
                soundManager.playButtonClick();
                onOpenHowToPlay();
              }}
              className="game-btn py-3 px-2 bg-gradient-to-b from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-white font-cartoon text-sm sm:text-base font-bold rounded-2xl border-2 border-amber-700 flex flex-col items-center justify-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <HelpCircle className="w-5 h-5" />
              <span>HOW TO</span>
            </button>
          </div>
        </div>

      </div>

      {/* Bottom 16:9 Footer Hint */}
      <div className="w-full flex items-center justify-between text-xs font-bold text-slate-700 z-10 bg-white/50 backdrop-blur-xs px-4 py-1.5 rounded-2xl border border-white/40">
        <span className="flex items-center gap-1.5">
          <Target className="w-4 h-4 text-emerald-600" />
          <span>Physics Engine: Matter.js 2D • 60 FPS</span>
        </span>
        <span className="hidden sm:inline text-slate-600">
          Slingshot Aim • Tap mid-air for Bird Abilities
        </span>
      </div>
    </div>
  );
};
