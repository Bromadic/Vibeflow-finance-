
import React from 'react';
import { X, Wallet, CreditCard, ArrowUpRight, ArrowDownRight, Calendar, Sparkles } from 'lucide-react';
import { Account, Transaction, AccountType } from '../types';

interface AccountDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  account: Account | null;
  transactions: Transaction[];
  currencySymbol: string;
}

const AccountDetailsModal: React.FC<AccountDetailsModalProps> = ({ isOpen, onClose, account, transactions, currencySymbol }) => {
  if (!isOpen || !account) return null;

  // Filter transactions for this account
  const accountTransactions = transactions
    .filter(t => t.accountId === account.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Calculate monthly spending for this account
  const currentMonth = new Date().getMonth();
  const spentThisMonth = accountTransactions
    .filter(t => t.type === 'EXPENSE' && new Date(t.date).getMonth() === currentMonth)
    .reduce((sum, t) => sum + t.amount, 0);

  const incomeThisMonth = accountTransactions
    .filter(t => t.type === 'INCOME' && new Date(t.date).getMonth() === currentMonth)
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg bg-[#050505] rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl border border-vibe-border max-h-[90vh] flex flex-col relative overflow-hidden"
        style={{ borderColor: account.color ? `${account.color}30` : undefined }}
      >
        {/* Background Ambient Glow */}
        {account.color && (
            <div 
                className="absolute top-0 left-0 right-0 h-32 opacity-20 blur-3xl pointer-events-none"
                style={{ backgroundColor: account.color }}
            />
        )}

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-vibe-border/50 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
             <div className="p-2 rounded-xl bg-[#111] border border-white/10 text-white">
                {account.type === AccountType.CASH ? <Wallet size={20} /> : <CreditCard size={20} />}
             </div>
             <div>
                <h2 className="text-lg font-bold text-vibe-text uppercase tracking-tight">{account.name}</h2>
                <p className="text-xs text-vibe-textMuted font-mono">{account.type}</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-vibe-panel text-vibe-textMuted transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6">
            
            {/* Balance Card */}
            <div className="text-center py-6">
                <p className="text-xs text-vibe-textMuted font-mono uppercase tracking-widest mb-2">Current Balance</p>
                <h1 className="text-5xl font-black text-vibe-text tracking-tighter" style={{ textShadow: `0 0 30px ${account.color}40` }}>
                    {currencySymbol}{account.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </h1>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#111] p-4 rounded-2xl border border-vibe-border">
                    <p className="text-[10px] text-vibe-textMuted uppercase font-mono mb-1">Out (Month)</p>
                    <p className="text-lg font-bold text-vibe-danger">-{currencySymbol}{spentThisMonth.toLocaleString()}</p>
                </div>
                <div className="bg-[#111] p-4 rounded-2xl border border-vibe-border">
                    <p className="text-[10px] text-vibe-textMuted uppercase font-mono mb-1">In (Month)</p>
                    <p className="text-lg font-bold text-vibe-success">+{currencySymbol}{incomeThisMonth.toLocaleString()}</p>
                </div>
            </div>

            {/* Recent History */}
            <div>
                <h3 className="text-sm font-bold text-vibe-text mb-4 uppercase tracking-wider font-mono border-b border-white/5 pb-2">Recent Activity</h3>
                <div className="space-y-3">
                    {accountTransactions.length === 0 ? (
                        <p className="text-center text-vibe-textMuted text-sm py-4 italic">No transactions found.</p>
                    ) : (
                        accountTransactions.map(t => (
                            <div key={t.id} className="flex justify-between items-center group p-2 hover:bg-white/5 rounded-lg transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-full ${t.type === 'INCOME' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                        {t.type === 'INCOME' ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm text-vibe-text">{t.merchant}</p>
                                        <p className="text-[10px] text-vibe-textMuted font-mono">{new Date(t.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <span className={`font-mono font-bold text-sm ${t.type === 'INCOME' ? 'text-vibe-success' : 'text-vibe-text'}`}>
                                    {t.type === 'INCOME' ? '+' : '-'}{currencySymbol}{Math.abs(t.amount).toLocaleString()}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Footer / Actions */}
            <div className="pt-4">
                <button 
                    onClick={onClose}
                    className="w-full py-4 bg-[#111] border border-vibe-border rounded-xl text-vibe-text font-bold uppercase text-xs hover:bg-white/5 transition-colors"
                >
                    Close
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AccountDetailsModal;
