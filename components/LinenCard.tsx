import React, { useMemo } from 'react';
import { Plus, Minus } from 'lucide-react';
import { LinenType, Transaction } from '../types';

interface LinenCardProps {
  linenType: LinenType;
  transactions: Transaction[];
  onAddClick: () => void;
}

const LinenCard: React.FC<LinenCardProps> = ({ linenType, transactions, onAddClick }) => {
  
  const stats = useMemo(() => {
    let totalIn = 0;
    let totalOut = 0;
    const historyIn: number[] = [];
    const historyOut: number[] = [];

    transactions.forEach(t => {
      if (t.amount > 0) {
        totalIn += t.amount;
        historyIn.push(t.amount);
      } else {
        totalOut += Math.abs(t.amount);
        historyOut.push(t.amount);
      }
    });

    return { totalIn, totalOut, historyIn, historyOut, balance: totalIn - totalOut };
  }, [transactions]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
      {/* Header / Title Area */}
      <div className="p-4 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className={`w-4 h-10 rounded-full ${linenType.colorClass}`}></div>
          <h3 className="font-bold text-lg text-slate-800">{linenType.name}</h3>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-400 uppercase font-semibold">Balance</div>
          <div className={`text-2xl font-bold ${stats.balance < 0 ? 'text-rose-600' : 'text-slate-900'}`}>
             {stats.balance}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 divide-x divide-slate-100 bg-slate-50/50">
        {/* ADDED Column */}
        <div className="p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-emerald-700 uppercase bg-emerald-100 px-2 py-1 rounded">Added (+)</span>
            <span className="font-bold text-emerald-700 text-lg">{stats.totalIn}</span>
          </div>
          <div className="flex flex-wrap gap-1 text-xs text-emerald-600/80 font-mono h-6 overflow-hidden">
            {stats.historyIn.length > 0 ? stats.historyIn.map(n => `+${n}`).join(', ') : <span className="italic text-slate-300">Empty</span>}
          </div>
        </div>

        {/* REMOVED Column */}
        <div className="p-3">
           <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-rose-700 uppercase bg-rose-100 px-2 py-1 rounded">Dirty (-)</span>
            <span className="font-bold text-rose-700 text-lg">{stats.totalOut}</span>
          </div>
           <div className="flex flex-wrap gap-1 text-xs text-rose-600/80 font-mono h-6 overflow-hidden">
            {stats.historyOut.length > 0 ? stats.historyOut.join(', ') : <span className="italic text-slate-300">Empty</span>}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onAddClick}
        className="w-full py-4 bg-white hover:bg-slate-50 text-slate-600 font-medium text-sm border-t border-slate-100 flex items-center justify-center gap-2 transition active:bg-slate-100"
      >
        <Plus size={16} className="text-emerald-500" />
        <span>/</span>
        <Minus size={16} className="text-rose-500" />
        <span className="ml-1">Update Log</span>
      </button>
    </div>
  );
};

export default LinenCard;
