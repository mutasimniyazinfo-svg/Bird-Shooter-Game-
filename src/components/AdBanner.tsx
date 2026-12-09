import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

// Set to true after adding your own 320x50 ad network script in public/ad-banner.html
const ENABLE_TOP_AD_BANNER = false;

export const AdBanner: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (!ENABLE_TOP_AD_BANNER || !isOnline) {
    return null;
  }

  return (
    <div className="w-full h-[52px] shrink-0 bg-slate-950 border-b border-slate-800/90 flex items-center justify-center overflow-hidden z-50">
      <div className="relative w-[320px] h-[50px] flex items-center justify-center overflow-hidden rounded-sm bg-slate-900/60">
        <span className="text-[10px] font-bold tracking-widest uppercase text-slate-600 select-none pointer-events-none">
          SPONSORED AD
        </span>
        <iframe
          src="/ad-banner.html"
          title="Sponsored Banner"
          width={320}
          height={50}
          scrolling="no"
          className="absolute inset-0 w-[320px] h-[50px] border-0 overflow-hidden block"
        />
      </div>
    </div>
  );
};
