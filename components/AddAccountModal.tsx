
import React, { useState } from 'react';
import { X, Check, Wallet, CreditCard, DollarSign, Palette } from 'lucide-react';
import { Account, AccountType } from '../types';

interface AddAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (account: Omit<Account, 'id'>) => void;
  currencySymbol: string;
}

const AddAccountModal: React.FC<AddAccountModalProps> = ({ isOpen, onClose, onSave, currencySymbol }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<AccountType>(AccountType.DEBIT);
  const [balance, setBalance] = useState('');
  const [color, setColor] = useState('#06B6D4'); // Default cyan

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name || !balance) return;
    
    onSave({
      name,
      type,
      balance: parseFloat(balance),
      currency: 'USD',
      color: color
    });
    
    // Reset
    setName('');
    setBalance('');
    setType(AccountType.DEBIT);
    setColor('#06B6D4');
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 p-4">
      <div className="w-full max-w-md bg-vibe-bg rounded-[2rem] shadow-2xl border border-vibe-border flex flex-col relative overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-vibe-border/50 bg-vibe-panel/50">
          <h2 className="text-xl font-bold text-vibe-text uppercase tracking-tight">Add Source</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-vibe-panel text-vibe-textMuted transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Account Type Selection */}
          <div className="grid grid-cols-2 gap-3">
             {Object.values(AccountType).map((t) => (
                 <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`py-3 px-2 rounded-xl border text-xs font-bold font-mono uppercase transition-all flex items-center justify-center gap-2 ${
                        type === t 
                            ? 'bg-vibe-text text-black border-white shadow-glow-white'
                            : 'bg-black border-vibe-border text-vibe-textMuted hover:border-vibe-textMuted'
                    }`}
                 >
                     {t === AccountType.CASH ? <Wallet size={14} /> : <CreditCard size={14} />}
                     {t}
                 </button>
             ))}
          </div>

          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-vibe-textMuted uppercase ml-1">Account Name</label>
            <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-vibe-panel border border-vibe-border rounded-xl px-4 py-4 text-vibe-text focus:outline-none focus:border-vibe-accent focus:ring-1 focus:ring-vibe-accent font-medium text-lg"
                placeholder="e.g. Chase Sapphire"
            />
          </div>
          
          <div className="grid grid-cols-3 gap-4">
             {/* Balance Input */}
             <div className="col-span-2 space-y-2">
                <label className="text-xs font-bold text-vibe-textMuted uppercase ml-1">Initial Balance</label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-vibe-accent font-bold text-xl font-mono">{currencySymbol}</span>
                    <input 
                        type="number"
                        value={balance}
                        onChange={(e) => setBalance(e.target.value)}
                        className="w-full bg-vibe-panel border border-vibe-border rounded-xl pl-10 pr-4 py-4 text-vibe-text focus:outline-none focus:border-vibe-accent focus:ring-1 focus:ring-vibe-accent font-bold text-2xl font-mono"
                        placeholder="0.00"
                    />
                </div>
             </div>

             {/* Color Picker */}
             <div className="space-y-2">
                 <label className="text-xs font-bold text-vibe-textMuted uppercase ml-1">Theme</label>
                 <div className="h-[60px] w-full bg-vibe-panel border border-vibe-border rounded-xl overflow-hidden relative group">
                    <input 
                        type="color" 
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] cursor-pointer p-0 border-0"
                    />
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-white mix-blend-difference">
                        <Palette size={20} />
                    </div>
                 </div>
             </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl shadow-glow-cyan active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 uppercase tracking-widest text-sm"
          >
            <Check size={20} />
            Create_Account
          </button>
        </div>

      </div>
    </div>
  );
};

export default AddAccountModal;
