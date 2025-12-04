
import React, { useState } from 'react';
import { X, Calendar, Plus, Trash2, Check, RefreshCw } from 'lucide-react';
import { RecurringExpense, Category, Account } from '../types';

interface RecurringManagerProps {
  isOpen: boolean;
  onClose: () => void;
  recurring: RecurringExpense[];
  categories: Category[];
  accounts: Account[];
  onSave: (items: RecurringExpense[]) => void;
  currencySymbol: string;
}

const RecurringManager: React.FC<RecurringManagerProps> = ({ isOpen, onClose, recurring, categories, accounts, onSave, currencySymbol }) => {
  const [items, setItems] = useState<RecurringExpense[]>(JSON.parse(JSON.stringify(recurring)));
  const [isAdding, setIsAdding] = useState(false);
  
  // Form State
  const [newMerchant, setNewMerchant] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newFrequency, setNewFrequency] = useState<'MONTHLY' | 'WEEKLY' | 'YEARLY'>('MONTHLY');
  const [newCategory, setNewCategory] = useState(categories[0]?.id);
  const [newDate, setNewDate] = useState('');

  if (!isOpen) return null;

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const handleAdd = () => {
    if (!newMerchant || !newAmount || !newDate) return;
    
    const newItem: RecurringExpense = {
        id: `rec_${Math.random().toString(36).substr(2, 9)}`,
        merchant: newMerchant,
        amount: parseFloat(newAmount),
        frequency: newFrequency as any,
        nextDueDate: new Date(newDate).toISOString(),
        categoryId: newCategory,
        accountId: accounts[0]?.id // Default to first account
    };

    setItems([...items, newItem]);
    setIsAdding(false);
    // Reset form
    setNewMerchant('');
    setNewAmount('');
    setNewDate('');
  };

  const handleSaveAll = () => {
      onSave(items);
      onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#050505] rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl border border-vibe-border h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-vibe-border/50">
          <div>
            <h2 className="text-xl font-bold text-vibe-text uppercase tracking-tight">Recurring_Ops</h2>
            <p className="text-xs text-vibe-textMuted font-mono">SUBSCRIPTION_MATRIX</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-black text-vibe-textMuted">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* List */}
            <div className="space-y-4">
                {items.map(item => {
                    const cat = categories.find(c => c.id === item.categoryId);
                    const daysUntil = Math.ceil((new Date(item.nextDueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                    
                    return (
                        <div key={item.id} className="group bg-black rounded-2xl p-4 border border-vibe-border hover:border-vibe-accent/50 transition-all flex justify-between items-center streak-bg relative overflow-hidden">
                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-vibe-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            
                            <div className="flex items-center gap-4 z-10">
                                <div className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center text-vibe-accent border border-vibe-border shadow-glow">
                                    <RefreshCw size={18} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-vibe-text">{item.merchant}</h4>
                                    <div className="flex items-center gap-2 text-xs text-vibe-textMuted">
                                        <span className="uppercase font-bold text-[9px] tracking-wider bg-[#111] px-1.5 py-0.5 rounded border border-vibe-border text-vibe-accentSec">{item.frequency}</span>
                                        <span className="font-mono text-[10px]">T-MINUS {daysUntil} DAYS</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right z-10">
                                <div className="font-bold text-vibe-text font-mono">{currencySymbol}{item.amount.toFixed(2)}</div>
                                <button onClick={() => handleDelete(item.id)} className="text-[10px] text-vibe-danger hover:underline mt-1 font-mono uppercase">TERMINATE</button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Add Form Toggle */}
            {!isAdding ? (
                <button 
                    onClick={() => setIsAdding(true)}
                    className="w-full py-3 border border-dashed border-vibe-border rounded-xl text-vibe-textMuted hover:border-vibe-accent hover:text-vibe-accent transition-all flex items-center justify-center gap-2 font-bold font-mono text-xs uppercase"
                >
                    <Plus size={16} />
                    Add_New_Node
                </button>
            ) : (
                <div className="bg-black rounded-2xl p-5 border border-vibe-accent/30 animation-in slide-in-from-bottom duration-300">
                    <h3 className="font-bold text-vibe-text mb-4 uppercase text-sm">New_Subscription</h3>
                    <div className="space-y-4">
                        <input 
                            placeholder="Merchant Name"
                            className="w-full bg-[#050505] border border-vibe-border rounded-xl px-4 py-3 text-vibe-text focus:border-vibe-accent focus:outline-none text-sm"
                            value={newMerchant}
                            onChange={(e) => setNewMerchant(e.target.value)}
                        />
                        <div className="flex gap-4">
                             <input 
                                type="number"
                                placeholder="Value"
                                className="flex-1 bg-[#050505] border border-vibe-border rounded-xl px-4 py-3 text-vibe-text focus:border-vibe-accent focus:outline-none font-mono text-sm"
                                value={newAmount}
                                onChange={(e) => setNewAmount(e.target.value)}
                            />
                            <select 
                                className="flex-1 bg-[#050505] border border-vibe-border rounded-xl px-4 py-3 text-vibe-text focus:border-vibe-accent focus:outline-none text-sm"
                                value={newFrequency}
                                onChange={(e) => setNewFrequency(e.target.value as any)}
                            >
                                <option value="MONTHLY">Monthly</option>
                                <option value="WEEKLY">Weekly</option>
                                <option value="YEARLY">Yearly</option>
                            </select>
                        </div>
                        <div className="flex gap-4">
                            <select 
                                className="flex-1 bg-[#050505] border border-vibe-border rounded-xl px-4 py-3 text-vibe-text focus:border-vibe-accent focus:outline-none text-sm"
                                value={newCategory}
                                onChange={(e) => setNewCategory(e.target.value)}
                            >
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                            <input 
                                type="date"
                                className="flex-1 bg-[#050505] border border-vibe-border rounded-xl px-4 py-3 text-vibe-text focus:border-vibe-accent focus:outline-none text-sm"
                                value={newDate}
                                onChange={(e) => setNewDate(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-3 pt-2">
                            <button onClick={() => setIsAdding(false)} className="flex-1 py-3 text-vibe-textMuted font-bold text-xs hover:text-white uppercase">Cancel</button>
                            <button onClick={handleAdd} className="flex-1 py-3 bg-vibe-accent text-white rounded-xl font-bold shadow-glow uppercase text-xs">Confirm_Add</button>
                        </div>
                    </div>
                </div>
            )}

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-vibe-border bg-[#050505] sticky bottom-0">
          <button
            onClick={handleSaveAll}
            className="w-full py-4 bg-vibe-text text-black font-bold rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
          >
            <Check size={18} />
            Commit_Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecurringManager;
