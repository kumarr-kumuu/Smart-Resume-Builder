
import React, { useState, useEffect } from 'react';
import { Database, CheckCircle, ShieldCheck } from 'lucide-react';

const ConnectivityBanner: React.FC = () => {
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const handleSyncStart = () => setIsSyncing(true);
    const handleSyncEnd = () => setIsSyncing(false);
    
    window.addEventListener('sync-start', handleSyncStart);
    window.addEventListener('sync-end', handleSyncEnd);

    return () => {
      window.removeEventListener('sync-start', handleSyncStart);
      window.removeEventListener('sync-end', handleSyncEnd);
    };
  }, []);

  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-white/5 bg-white/5 transition-all duration-500 glass">
      <div className="relative">
        {isSyncing ? (
          <Database size={14} className="text-brand-red animate-pulse" />
        ) : (
          <ShieldCheck size={14} className="text-emerald-500" />
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">
          {isSyncing ? 'Writing to Disk' : 'Local Storage Active'}
        </span>
        <span className="text-[7px] font-bold uppercase tracking-tighter text-gray-600">
          Private Device Database
        </span>
      </div>
    </div>
  );
};

export default ConnectivityBanner;
