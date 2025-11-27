
import React, { useState } from 'react';
import { Server, Link, Save, RefreshCw, CheckCircle2 } from 'lucide-react';
import { AdminConfig } from '../types';

interface AdminPanelDialogProps {
  config: AdminConfig;
  onSave: (config: AdminConfig) => void;
  onClose: () => void;
}

const AdminPanelDialog: React.FC<AdminPanelDialogProps> = ({ config, onSave, onClose }) => {
  const [url, setUrl] = useState(config.adminUrl);
  const [key, setKey] = useState(config.apiKey);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSync = () => {
    setIsSyncing(true);
    setSyncStatus('idle');
    
    // Simulate API Call
    setTimeout(() => {
        setIsSyncing(false);
        setSyncStatus('success');
        // Save automatically after successful sync
        onSave({
            adminUrl: url,
            apiKey: key,
            lastSync: Date.now()
        });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-sm bg-[#1e293b] rounded-2xl shadow-2xl overflow-hidden border border-slate-700 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-20 transform rotate-12">
             <Server size={64} />
          </div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Link size={20} />
            Admin Panel Link
          </h2>
          <p className="text-cyan-100 text-xs">Link app to remote configuration</p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          
          <div className="space-y-2">
            <label className="text-xs text-cyan-400 font-bold uppercase tracking-wider">Panel URL / JSON Config</label>
            <input 
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://panel.example.com/api/config"
              className="w-full bg-slate-800 border-b-2 border-slate-600 focus:border-cyan-500 px-3 py-3 outline-none transition-colors text-white text-sm font-mono placeholder:text-slate-600"
            />
          </div>

          <div className="space-y-2">
             <label className="text-xs text-cyan-400 font-bold uppercase tracking-wider">API Key (Optional)</label>
            <input 
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-slate-800 border-b-2 border-slate-600 focus:border-cyan-500 px-3 py-3 outline-none transition-colors text-white text-sm font-mono placeholder:text-slate-600"
            />
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4 flex items-center justify-between border border-slate-700">
             <div>
                <div className="text-xs text-slate-400 font-bold uppercase">Last Sync</div>
                <div className="text-sm text-slate-200">
                    {config.lastSync ? new Date(config.lastSync).toLocaleString() : 'Never'}
                </div>
             </div>
             
             {syncStatus === 'success' && (
                 <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded">
                    <CheckCircle2 size={12} />
                    SYNCED
                 </div>
             )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 p-4 pt-0">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-slate-400 font-bold text-sm hover:text-white transition-colors uppercase"
          >
            Close
          </button>
          <button 
            onClick={handleSync}
            disabled={isSyncing || !url}
            className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-sm rounded-lg hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-500/20 transition-all uppercase flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSyncing ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
            {isSyncing ? 'Syncing...' : 'Save & Sync'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanelDialog;
