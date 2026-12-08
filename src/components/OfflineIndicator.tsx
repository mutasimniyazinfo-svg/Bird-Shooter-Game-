import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-3 left-3 z-50 flex items-center gap-2 rounded-2xl bg-amber-500/95 border border-amber-300 px-3 py-1.5 text-xs font-bold text-amber-950 shadow-lg backdrop-blur-sm">
      <WifiOff className="w-3.5 h-3.5" />
      <span>Offline Mode — Playing locally</span>
    </div>
  );
};
