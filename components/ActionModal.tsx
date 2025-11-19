import React, { useState } from 'react';
import { X, Plus, Minus, Save } from 'lucide-react';
import { LinenType } from '../types';
import { PRESET_AMOUNTS } from '../constants';

interface ActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  linenType: LinenType | null;
  onConfirm: (amount: number) => void;
}

const ActionModal: React.FC<ActionModalProps> = ({ isOpen, onClose, linenType, onConfirm }) => {
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [customAmount, setCustomAmount] = useState<string>('');

  if (!isOpen || !linenType) return null;

  const handlePresetClick = (amount: number) => {
    const finalAmount = mode === 'add' ? amount : -amount;
    onConfirm(finalAmount);
    resetAndClose();
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(customAmount);
    if (!isNaN(val) && val > 0) {
      const finalAmount = mode === 'add' ? val : -val;
      onConfirm(finalAmount);
      resetAndClose();
    }
  };

  const resetAndClose = () => {
    setCustomAmount('');
    setMode('add');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-200">
        
        {/* Header */}
        <div className={`p-4 flex justify-between items-center text-white ${linenType.colorClass}`}>
          <h3 className="text-xl font-bold">{linenType.name}</h3>
          <button onClick={resetAndClose} className="p-1 hover:bg-white/20 rounded-full transition">
            <X size={24} />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="flex p-2 gap-2 bg-slate-50 border-b">
          <button
            onClick={() => setMode('add')}
            className={`flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
              mode === 'add' 
                ? 'bg-emerald-600 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            <Plus size={20} />
            Add to Reception
          </button>
          <button
            onClick={() => setMode('remove')}
            className={`flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
              mode === 'remove' 
                ? 'bg-rose-600 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            <Minus size={20} />
            Remove Dirty
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Presets */}
          <div>
            <p className="text-sm text-slate-500 font-medium mb-3 uppercase tracking-wide">Quick Select</p>
            <div className="grid grid-cols-5 gap-2">
              {PRESET_AMOUNTS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => handlePresetClick(amount)}
                  className={`h-12 rounded-lg font-bold text-lg transition transform active:scale-95 ${
                    mode === 'add'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                  }`}
                >
                  {amount}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Input */}
          <form onSubmit={handleCustomSubmit}>
             <p className="text-sm text-slate-500 font-medium mb-3 uppercase tracking-wide">Or Enter Amount</p>
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="Type number..."
                className="flex-1 border border-slate-300 rounded-lg px-4 text-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
                autoFocus
              />
              <button
                type="submit"
                disabled={!customAmount}
                className={`px-6 rounded-lg font-bold text-white transition ${
                   !customAmount ? 'bg-slate-300' : (mode === 'add' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700')
                }`}
              >
                <Save size={24} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ActionModal;
