import React, { useState } from 'react';
import { Download, MoreVertical, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { soundManager } from '../audio/soundManager';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    soundManager.playButtonClick();
    if (isInstallable) {
      const ok = await install();
      if (!ok) {
        setShowGuide(true);
      }
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        id="btn-pwa-install"
        data-no-auto-landscape="true"
        onClick={() => void handleClick()}
        className="px-2.5 sm:px-3 py-2 bg-gradient-to-b from-emerald-400 to-emerald-600 hover:from-emerald-300 hover:to-emerald-500 text-white font-cartoon text-xs font-extrabold rounded-2xl border-2 border-emerald-700 shadow-md active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
        title="Install Bird Shooter on your device"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>INSTALL APP</span>
      </button>

      {showGuide && (
        <div
          data-no-auto-landscape="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl border-4 border-emerald-400 text-slate-800">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg sm:text-xl font-extrabold font-cartoon text-slate-900">
                {isIOS ? 'Install on iPhone / iPad' : 'Install Bird Shooter App'}
              </h3>
              <button
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm font-medium text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-xs shrink-0">
                    1
                  </span>
                  <span>
                    Tap the <Share className="inline w-4 h-4 text-sky-600 mx-0.5" /> <strong>Share</strong> button in Safari.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-xs shrink-0">
                    2
                  </span>
                  <span>
                    Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm font-medium text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-xs shrink-0">
                    1
                  </span>
                  <span>
                    Open your browser menu <MoreVertical className="inline w-4 h-4 text-slate-700 mx-0.5" /> (top-right corner in Chrome).
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-xs shrink-0">
                    2
                  </span>
                  <span>
                    Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                  </span>
                </li>
              </ol>
            )}

            <button
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-2xl bg-emerald-500 hover:bg-emerald-600 py-2.5 text-sm font-bold font-cartoon text-white shadow-md cursor-pointer"
            >
              GOT IT!
            </button>
          </div>
        </div>
      )}
    </>
  );
};
