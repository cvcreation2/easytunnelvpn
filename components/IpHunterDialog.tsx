import React, { useState } from 'react';
import { Ban, RotateCw } from 'lucide-react';

interface IpHunterDialogProps {
  onClose: () => void;
}

const IpHunterDialog: React.FC<IpHunterDialogProps> = ({ onClose }) => {
  const [isChecking, setIsChecking] = useState(false);

  const handleCheck = () => {
    setIsChecking(true);
    setTimeout(() => {
        setIsChecking(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-xs bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#7c3aed] px-6 py-4">
          <h2 className="text-xl font-bold text-white">GTM IP Hunter</h2>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col items-center text-center">
            <div className="mb-6 relative">
                 <Ban size={64} className="text-red-500" strokeWidth={1.5} />
            </div>
            
            <p className="text-lg font-medium text-slate-800 mb-6 leading-relaxed">
                Disconnected. Please Airplane Mode On/Off and Try Again.
            </p>

            <div className="flex gap-3 w-full">
                <button 
                    onClick={onClose}
                    className="flex-1 py-3 text-[#7c3aed] font-bold text-sm hover:bg-purple-50 rounded-xl transition-colors uppercase border border-purple-100"
                >
                    Close
                </button>
                <button 
                    onClick={handleCheck}
                    className="flex-1 py-3 bg-[#7c3aed] text-white font-bold text-sm rounded-xl hover:bg-[#6d28d9] shadow-lg shadow-purple-500/20 transition-all uppercase flex items-center justify-center gap-2"
                >
                    {isChecking ? <RotateCw size={16} className="animate-spin"/> : 'Check Again'}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default IpHunterDialog;