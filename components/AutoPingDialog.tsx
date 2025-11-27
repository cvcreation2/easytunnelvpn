import React, { useState } from 'react';

interface AutoPingDialogProps {
  onClose: () => void;
}

const AutoPingDialog: React.FC<AutoPingDialogProps> = ({ onClose }) => {
  const [host, setHost] = useState('www.google.com');
  const [timeout, setTimeout] = useState('10');
  const [threads, setThreads] = useState('3');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-sm bg-[#1e293b] rounded-2xl shadow-2xl overflow-hidden border border-slate-700 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-violet-600 px-6 py-4">
          <h2 className="text-xl font-bold text-white">Auto Ping</h2>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-xs text-violet-400 font-bold uppercase tracking-wider">Ping destination (host)</label>
            <input 
              type="text"
              value={host}
              onChange={(e) => setHost(e.target.value)}
              className="w-full bg-slate-800 border-b-2 border-slate-600 focus:border-violet-500 px-3 py-2 outline-none transition-colors text-white"
            />
          </div>

          <div className="space-y-2">
             <label className="text-xs text-violet-400 font-bold uppercase tracking-wider">Ping timeout (seconds)</label>
            <input 
              type="number"
              value={timeout}
              onChange={(e) => setTimeout(e.target.value)}
              className="w-full bg-slate-800 border-b-2 border-slate-600 focus:border-violet-500 px-3 py-2 outline-none transition-colors text-white"
            />
          </div>

          <div className="space-y-2">
             <label className="text-xs text-violet-400 font-bold uppercase tracking-wider">Ping Thread (seconds)</label>
            <input 
              type="number"
              value={threads}
              onChange={(e) => setThreads(e.target.value)}
              className="w-full bg-slate-800 border-b-2 border-slate-600 focus:border-violet-500 px-3 py-2 outline-none transition-colors text-white"
            />
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-2 p-4 pt-0">
          <button 
            onClick={onClose}
            className="px-6 py-2 text-violet-400 font-bold text-sm hover:bg-slate-800 rounded-lg transition-colors uppercase"
          >
            Cancel
          </button>
          <button 
            onClick={onClose}
            className="px-8 py-2 bg-violet-600 text-white font-bold text-sm rounded-lg hover:bg-violet-700 shadow-lg shadow-violet-600/20 transition-all uppercase"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AutoPingDialog;