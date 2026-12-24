import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl border border-amber-300/40 bg-amber-500/95 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-xl backdrop-blur-sm"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>دۆخی ئۆفلاین — یارییەکە بەردەوامە</span>
    </div>
  );
}
