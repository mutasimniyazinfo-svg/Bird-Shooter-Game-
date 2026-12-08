import React, { useEffect, useRef } from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const AdBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isOnline) return;

    container.innerHTML = '';

    const win = window as unknown as { atOptions?: Record<string, unknown> };
    win.atOptions = {
      key: '846f1ad5f0f30e2bffddebdea474724e',
      format: 'iframe',
      height: 50,
      width: 320,
      params: {},
    };

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://bicea.org/22/846f1ad5f0f30e2bffddebdea474724e';
    script.async = false;
    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, [isOnline]);

  if (!isOnline) {
    return null;
  }

  return (
    <div className="w-full h-[52px] shrink-0 bg-slate-950 border-b border-slate-800/80 flex items-center justify-center overflow-hidden z-50">
      <div
        ref={containerRef}
        className="w-[320px] h-[50px] flex items-center justify-center overflow-hidden"
      />
    </div>
  );
};
