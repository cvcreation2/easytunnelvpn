import React from 'react';
import { ArrowUp, ArrowDown, Activity } from 'lucide-react';
import { formatBytes } from '../utils/formatters';

interface StatsStripProps {
  upload: number; // KB/s
  download: number; // KB/s
  isConnected: boolean;
}

const StatsStrip: React.FC<StatsStripProps> = ({ upload, download, isConnected }) => {
  return (
    <div className="grid grid-cols-2 gap-4 mb-4">
      <div className="glass-panel p-4 rounded-xl flex items-center justify-between group hover:bg-slate-800/50 transition-colors">
        <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isConnected ? 'bg-violet-500/20 text-violet-400' : 'bg-slate-700/50 text-slate-500'}`}>
                <ArrowUp size={20} />
            </div>
            <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Upload</div>
                <div className="text-lg font-mono font-medium text-white">
                    {isConnected ? formatBytes(upload * 1024) : '0 B'}/s
                </div>
            </div>
        </div>
      </div>

      <div className="glass-panel p-4 rounded-xl flex items-center justify-between group hover:bg-slate-800/50 transition-colors">
        <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isConnected ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700/50 text-slate-500'}`}>
                <ArrowDown size={20} />
            </div>
            <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Download</div>
                <div className="text-lg font-mono font-medium text-white">
                     {isConnected ? formatBytes(download * 1024) : '0 B'}/s
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default StatsStrip;