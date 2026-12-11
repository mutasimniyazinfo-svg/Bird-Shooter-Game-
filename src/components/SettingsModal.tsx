import React, { useState } from 'react';
import { X, Volume2, VolumeX, Music, Eye, Trash2 } from 'lucide-react';
import { GameSettings } from '../types';
import { soundManager } from '../audio/soundManager';

interface SettingsModalProps {
  settings: GameSettings;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  onResetData: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdateSettings,
  onResetData,
  onClose
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in select-none">
      <div className="w-full max-w-sm min-[480px]:max-w-xl max-h-full overflow-y-auto touch-pan-y bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-slate-700 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-2xl flex flex-col gap-2.5 sm:gap-3">
        {/* Header */}
        <div className="flex items-center justify-between pb-1.5 border-b border-slate-700">
          <h2 className="text-lg sm:text-2xl font-extrabold font-cartoon text-white">
            SETTINGS
          </h2>
          <button
            id="btn-close-settings"
            onClick={() => {
              soundManager.playButtonClick();
              onClose();
            }}
            className="p-1.5 sm:p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-2 sm:gap-2.5">
          {/* Sound Effects Controls */}
          <div className="flex flex-col gap-1.5 bg-slate-950/50 p-3 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-sky-400" />
                <span>Sound Effects</span>
              </span>
              <button
                id="toggle-sfx"
                onClick={() => {
                  const nextVal = !settings.soundEnabled;
                  onUpdateSettings({ soundEnabled: nextVal });
                  soundManager.updateSettings({ ...settings, soundEnabled: nextVal });
                  if (nextVal) soundManager.playButtonClick();
                }}
                className={`w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  settings.soundEnabled ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.soundEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {settings.soundEnabled && (
              <div className="flex items-center gap-3 pt-1">
                <input
                  id="slider-sound-volume"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.soundVolume}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onUpdateSettings({ soundVolume: val });
                    soundManager.updateSettings({ ...settings, soundVolume: val });
                  }}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-400"
                />
                <span className="text-xs font-bold text-slate-400 min-w-[30px]">
                  {Math.round(settings.soundVolume * 100)}%
                </span>
              </div>
            )}
          </div>

          {/* Background Music Controls */}
          <div className="flex flex-col gap-1.5 bg-slate-950/50 p-3 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Music className="w-4 h-4 text-purple-400" />
                <span>Cartoon Music</span>
              </span>
              <button
                id="toggle-music"
                onClick={() => {
                  const nextVal = !settings.musicEnabled;
                  onUpdateSettings({ musicEnabled: nextVal });
                  soundManager.updateSettings({ ...settings, musicEnabled: nextVal });
                  soundManager.playButtonClick();
                }}
                className={`w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  settings.musicEnabled ? 'bg-purple-500' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    settings.musicEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {settings.musicEnabled && (
              <div className="flex items-center gap-3 pt-1">
                <input
                  id="slider-music-volume"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.musicVolume}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onUpdateSettings({ musicVolume: val });
                    soundManager.updateSettings({ ...settings, musicVolume: val });
                  }}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-400"
                />
                <span className="text-xs font-bold text-slate-400 min-w-[30px]">
                  {Math.round(settings.musicVolume * 100)}%
                </span>
              </div>
            )}
          </div>

          {/* Trajectory Guide Toggle */}
          <div className="flex items-center justify-between bg-slate-950/50 p-3 rounded-2xl border border-slate-800">
            <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Eye className="w-4 h-4 text-amber-400" />
              <span>Trajectory Arc</span>
            </span>
            <button
              id="toggle-trajectory"
              onClick={() => {
                soundManager.playButtonClick();
                onUpdateSettings({ showTrajectory: !settings.showTrajectory });
              }}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                settings.showTrajectory ? 'bg-amber-500' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.showTrajectory ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Reset Game Data */}
          {!confirmReset ? (
            <button
              id="btn-reset-data"
              onClick={() => {
                soundManager.playButtonClick();
                setConfirmReset(true);
              }}
              className="flex items-center justify-center gap-2 py-3 px-3 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-xs font-bold rounded-2xl border border-rose-800/50 transition-all cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Reset Game (Start Level 1)</span>
            </button>
          ) : (
            <div className="flex flex-col gap-2 bg-rose-950/60 p-2.5 rounded-2xl border border-rose-500/60">
              <span className="text-[11px] font-bold text-rose-200 text-center">
                Clear all progress & start Level 1?
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  id="btn-confirm-reset-data"
                  onClick={() => {
                    soundManager.playButtonClick();
                    setConfirmReset(false);
                    onResetData();
                  }}
                  className="py-1.5 px-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold rounded-xl cursor-pointer"
                >
                  YES, RESET
                </button>
                <button
                  id="btn-cancel-reset-data"
                  onClick={() => {
                    soundManager.playButtonClick();
                    setConfirmReset(false);
                  }}
                  className="py-1.5 px-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold rounded-xl cursor-pointer"
                >
                  CANCEL
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
