import React, { useState } from 'react';
import { Plus, Trash2, RotateCcw, CheckCircle, X } from 'lucide-react';
import { LinenType } from '../types';

interface SettingsProps {
  linenTypes: LinenType[];
  onAddType: (name: string, color: string) => void;
  onRemoveType: (id: string) => void;
  onClearData: () => void;
}

const AVAILABLE_COLORS = [
  { name: 'Slate', class: 'bg-slate-600' },
  { name: 'Red', class: 'bg-red-600' },
  { name: 'Orange', class: 'bg-orange-500' },
  { name: 'Amber', class: 'bg-amber-600' },
  { name: 'Green', class: 'bg-emerald-600' },
  { name: 'Teal', class: 'bg-teal-600' },
  { name: 'Blue', class: 'bg-blue-600' },
  { name: 'Indigo', class: 'bg-indigo-600' },
  { name: 'Violet', class: 'bg-violet-600' },
  { name: 'Pink', class: 'bg-pink-600' },
];

const Settings: React.FC<SettingsProps> = ({ linenTypes, onAddType, onRemoveType, onClearData }) => {
  const [newName, setNewName] = useState('');
  const [selectedColor, setSelectedColor] = useState(AVAILABLE_COLORS[0].class);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim()) {
      onAddType(newName.trim(), selectedColor);
      setNewName('');
    }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Reset Zone */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
           <RotateCcw size={20} />
           Daily Reset
        </h2>
        <p className="text-slate-500 text-sm mb-4">
          Start a new day by clearing all counts. This will calculate final totals and wipe the history for today. Inventory types will remain.
        </p>
        
        {!showResetConfirm ? (
            <button 
                onClick={() => setShowResetConfirm(true)}
                className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-200 w-full sm:w-auto"
            >
                Clear All Data
            </button>
        ) : (
            <div className="flex gap-3 animate-in fade-in slide-in-from-left-2">
                <button 
                    onClick={() => { onClearData(); setShowResetConfirm(false); }}
                    className="bg-rose-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-rose-700 flex-1 sm:flex-none"
                >
                    Confirm Clear
                </button>
                <button 
                    onClick={() => setShowResetConfirm(false)}
                    className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-200 flex-1 sm:flex-none"
                >
                    Cancel
                </button>
            </div>
        )}
      </div>

      {/* Manage Types */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 mb-6">Manage Linen Types</h2>
        
        <form onSubmit={handleAdd} className="mb-8 bg-slate-50 p-4 rounded-lg border border-slate-200">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Add New Type</label>
            <div className="flex flex-col gap-3">
                <input 
                    type="text" 
                    placeholder="E.g., White Robe Large"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
                
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {AVAILABLE_COLORS.map((col) => (
                        <button
                            type="button"
                            key={col.class}
                            onClick={() => setSelectedColor(col.class)}
                            className={`w-8 h-8 rounded-full flex-shrink-0 border-2 ${col.class} ${selectedColor === col.class ? 'border-slate-800 scale-110 shadow-md' : 'border-transparent opacity-70'}`}
                            title={col.name}
                        />
                    ))}
                </div>

                <button 
                    type="submit" 
                    disabled={!newName.trim()}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    <Plus size={18} /> Add Type
                </button>
            </div>
        </form>

        <div className="space-y-3">
            {linenTypes.map((type) => (
                <div key={type.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50">
                    <div className="flex items-center gap-3">
                        <div className={`w-3 h-10 rounded-full ${type.colorClass}`}></div>
                        <span className="font-medium text-slate-700">{type.name}</span>
                    </div>
                    <button 
                        onClick={() => onRemoveType(type.id)}
                        className="text-slate-400 hover:text-rose-500 p-2"
                        title="Remove type"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            ))}
            {linenTypes.length === 0 && (
                <p className="text-center text-slate-400 py-4">No linen types defined.</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
