import React, { useState, useEffect, useMemo } from 'react';
import { LayoutList, Settings as SettingsIcon, BarChart3 } from 'lucide-react';
import LinenCard from './components/LinenCard';
import ActionModal from './components/ActionModal';
import Settings from './components/Settings';
import { LinenType, Transaction } from './types';
import { DEFAULT_LINEN_TYPES } from './constants';

// Local Storage Keys
const STORAGE_TYPES_KEY = 'spa_linen_types';
const STORAGE_TRANSACTIONS_KEY = 'spa_linen_transactions';

function App() {
  // --- State ---
  const [activeTab, setActiveTab] = useState<'log' | 'settings'>('log');
  const [linenTypes, setLinenTypes] = useState<LinenType[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLinen, setSelectedLinen] = useState<LinenType | null>(null);

  // --- Effects ---

  // Load initial data
  useEffect(() => {
    const storedTypes = localStorage.getItem(STORAGE_TYPES_KEY);
    const storedTrans = localStorage.getItem(STORAGE_TRANSACTIONS_KEY);

    if (storedTypes) {
      setLinenTypes(JSON.parse(storedTypes));
    } else {
      setLinenTypes(DEFAULT_LINEN_TYPES);
    }

    if (storedTrans) {
      setTransactions(JSON.parse(storedTrans));
    }
  }, []);

  // Save data on change
  useEffect(() => {
    localStorage.setItem(STORAGE_TYPES_KEY, JSON.stringify(linenTypes));
  }, [linenTypes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_TRANSACTIONS_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // --- Handlers ---

  const handleOpenModal = (linen: LinenType) => {
    setSelectedLinen(linen);
    setIsModalOpen(true);
  };

  const handleTransaction = (amount: number) => {
    if (!selectedLinen) return;
    
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      linenTypeId: selectedLinen.id,
      amount,
      timestamp: Date.now(),
    };

    setTransactions(prev => [...prev, newTransaction]);
  };

  const handleAddType = (name: string, colorClass: string) => {
    const newType: LinenType = {
      id: Date.now().toString(),
      name,
      colorClass,
    };
    setLinenTypes(prev => [...prev, newType]);
  };

  const handleRemoveType = (id: string) => {
    if (window.confirm('Are you sure? This will also hide history for this item.')) {
        setLinenTypes(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleClearData = () => {
    setTransactions([]);
    // We do NOT clear types, only the log
  };

  // --- Derived State ---

  const grandTotal = useMemo(() => {
     let total = 0;
     transactions.forEach(t => total += t.amount);
     return total;
  }, [transactions]);

  const totalIn = useMemo(() => {
    return transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const totalOut = useMemo(() => {
    return transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
  }, [transactions]);

  return (
    <div className="min-h-screen flex flex-col max-w-2xl mx-auto bg-slate-50 shadow-2xl shadow-slate-200">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">SPA<span className="text-blue-600">LINEN</span></h1>
            <p className="text-xs text-slate-500 font-medium">Daily Logbook</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 font-semibold uppercase">Net Total</span>
            <div className={`text-xl font-bold ${grandTotal < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
               {grandTotal > 0 ? '+' : ''}{grandTotal}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 space-y-4 overflow-y-auto">
        {activeTab === 'log' && (
          <>
            {/* Daily Summary Strip */}
            <div className="flex gap-4 mb-6">
              <div className="flex-1 bg-emerald-50 border border-emerald-100 rounded-lg p-3 text-center">
                <div className="text-xs text-emerald-600 font-bold uppercase">Total In</div>
                <div className="text-2xl font-bold text-emerald-700">{totalIn}</div>
              </div>
               <div className="flex-1 bg-rose-50 border border-rose-100 rounded-lg p-3 text-center">
                <div className="text-xs text-rose-600 font-bold uppercase">Total Out</div>
                <div className="text-2xl font-bold text-rose-700">{totalOut}</div>
              </div>
            </div>

            <div className="space-y-4 pb-24">
              {linenTypes.map((linen) => (
                <LinenCard
                  key={linen.id}
                  linenType={linen}
                  transactions={transactions.filter(t => t.linenTypeId === linen.id)}
                  onAddClick={() => handleOpenModal(linen)}
                />
              ))}
              {linenTypes.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                  <p>No linen types configured.</p>
                  <button onClick={() => setActiveTab('settings')} className="text-blue-600 underline mt-2">Go to Settings</button>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'settings' && (
          <Settings 
            linenTypes={linenTypes}
            onAddType={handleAddType}
            onRemoveType={handleRemoveType}
            onClearData={handleClearData}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-slate-200 flex justify-around p-2 sticky bottom-0 z-20 pb-safe">
        <button
          onClick={() => setActiveTab('log')}
          className={`flex flex-col items-center p-2 rounded-lg w-24 transition ${
            activeTab === 'log' ? 'text-blue-600 bg-blue-50' : 'text-slate-400 hover:bg-slate-50'
          }`}
        >
          <LayoutList size={24} />
          <span className="text-xs font-medium mt-1">Logbook</span>
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center p-2 rounded-lg w-24 transition ${
            activeTab === 'settings' ? 'text-blue-600 bg-blue-50' : 'text-slate-400 hover:bg-slate-50'
          }`}
        >
          <SettingsIcon size={24} />
          <span className="text-xs font-medium mt-1">Settings</span>
        </button>
      </nav>

      <ActionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        linenType={selectedLinen}
        onConfirm={handleTransaction}
      />
    </div>
  );
}

export default App;
