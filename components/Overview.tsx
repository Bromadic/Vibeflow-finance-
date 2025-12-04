
import React from 'react';
import { Plus, ArrowUpRight, ArrowDownRight, CreditCard, Wallet, Calendar, Flame, ChevronRight } from 'lucide-react';
import { Account, Transaction, AccountType, Budget, UserGamification, UserProfile } from '../types';
import { ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

interface OverviewProps {
  accounts: Account[];
  transactions: Transaction[];
  budgets: Budget[];
  monthlyBudgetLimit: number;
  gamification: UserGamification;
  userProfile: UserProfile;
  currencySymbol: string;
  onAddClick: () => void;
  onOpenBudgets: () => void;
  onOpenRecurring: () => void;
  onOpenRewards: () => void;
  onProfileClick: () => void;
  onTransactionClick: (transaction: Transaction) => void;
  onAddAccount: () => void;
  onViewAll: () => void;
  searchTerm: string;
  onAccountClick: (account: Account) => void;
}

const Overview: React.FC<OverviewProps> = ({ 
  accounts, 
  transactions, 
  budgets, 
  monthlyBudgetLimit,
  gamification,
  userProfile,
  currencySymbol,
  onAddClick, 
  onOpenBudgets, 
  onOpenRecurring, 
  onOpenRewards,
  onProfileClick,
  onTransactionClick,
  onAddAccount,
  onViewAll,
  searchTerm,
  onAccountClick
}) => {
  
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  
  // Calculate Total Spent This Month (Global)
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const totalSpentThisMonth = transactions
    .filter(t => {
        const d = new Date(t.date);
        return t.type === 'EXPENSE' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBudgetPercent = monthlyBudgetLimit > 0 ? (totalSpentThisMonth / monthlyBudgetLimit) * 100 : 0;

  // Prepare simple chart data
  const data = [
    { name: 'Mon', amt: 120 },
    { name: 'Tue', amt: 80 },
    { name: 'Wed', amt: 200 },
    { name: 'Thu', amt: 150 },
    { name: 'Fri', amt: 300 },
    { name: 'Sat', amt: 450 },
    { name: 'Sun', amt: 100 },
  ];

  // Filter Accounts based on search
  const filteredAccounts = accounts.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter Recent Transactions based on search
  const recentTransactions = transactions.filter(t => 
    t.merchant.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.amount.toString().includes(searchTerm)
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

  return (
    <div className="space-y-6 p-4 pt-8 pb-24 animate-slide-up">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-vibe-textMuted text-xs font-bold tracking-widest font-mono uppercase mb-1">Total Balance</h2>
          <h1 className="text-4xl font-black text-vibe-text tracking-tight font-mono">
            {currencySymbol}<span className="text-transparent bg-clip-text bg-gradient-to-r from-vibe-text via-vibe-text to-vibe-textMuted">{totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
            {/* Gamification Flame (Orange) */}
            {gamification.enabled && (
                <button 
                    onClick={onOpenRewards}
                    className={`relative flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 group overflow-hidden ${
                        gamification.currentStreak > 0 
                            ? 'bg-vibe-neonOrange/10 border-vibe-neonOrange/50 shadow-glow-orange hover:bg-vibe-neonOrange/20' 
                            : 'bg-vibe-panel border-vibe-border hover:border-vibe-neonOrange/50'
                    }`}
                >
                    <div className="relative">
                        <Flame 
                            size={18} 
                            className={`text-vibe-neonOrange transition-all duration-300 ${
                                gamification.currentStreak > 0 
                                    ? 'fill-vibe-neonOrange drop-shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-pulse-slow scale-110' 
                                    : 'group-hover:scale-110 group-hover:text-amber-400'
                            }`} 
                        />
                    </div>
                    <span className={`text-xs font-bold font-mono transition-colors ${gamification.currentStreak > 0 ? 'text-vibe-text' : 'text-vibe-textMuted'}`}>
                        {gamification.currentStreak}
                    </span>
                </button>
            )}
            
            <button 
                onClick={onProfileClick}
                className={`w-10 h-10 rounded-full border border-vibe-border flex items-center justify-center overflow-hidden ring-2 ring-vibe-border active:scale-95 transition-transform ${userProfile.gradient ? `bg-gradient-to-br ${userProfile.gradient}` : 'bg-vibe-panel'}`}
            >
                {userProfile.type === 'IMAGE' ? (
                   <img src={userProfile.avatar} alt="User" className="w-full h-full object-cover opacity-90 hover:opacity-100" />
                ) : (
                   <span className="text-lg">{userProfile.avatar}</span>
                )}
            </button>
        </div>
      </div>

      {/* Account Cards (Horizontal Scroll) */}
      <div className="flex gap-4 overflow-x-auto pb-6 -mx-4 px-4 no-scrollbar">
        {filteredAccounts.map((acc, index) => {
          // Dynamic Neon Logic
          const neonColor = acc.color || '#fff';
          
          return (
          <div 
            key={acc.id}
            onClick={() => onAccountClick(acc)}
            className="min-w-[280px] h-[160px] rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden transition-all duration-500 active:scale-95 group cursor-pointer animate-float border border-transparent hover:border-[var(--card-color)] shadow-[0_0_20px_-10px_var(--card-color)] hover:shadow-[0_0_30px_-5px_var(--card-color)]"
            style={{
                '--card-color': neonColor,
                background: `linear-gradient(145deg, ${neonColor}15 0%, var(--panel) 90%)`,
                animationDelay: `${index * 0.15}s`
            } as React.CSSProperties}
          >
            {/* Hover Streak Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-streak pointer-events-none" style={{ backgroundSize: '200% 100%', animationDuration: '0.8s' }}></div>

            {/* Inner Glow Blob */}
            <div 
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[60px] opacity-20 animate-pulse-slow"
                style={{ backgroundColor: neonColor }}
            />
            
            <div className="flex justify-between items-start z-10 relative text-vibe-text">
              <div>
                <p 
                    className="text-[10px] font-bold tracking-widest font-mono uppercase"
                    style={{ color: neonColor, textShadow: `0 0 10px ${neonColor}80` }}
                >
                    {acc.type}
                </p>
                <p className="font-bold text-lg mt-1 text-vibe-text drop-shadow-md">{acc.name}</p>
              </div>
              <div 
                className="p-2 rounded-lg backdrop-blur-sm border border-white/5 shadow-inner"
                style={{ backgroundColor: `${neonColor}15` }}
              >
                 {acc.type === AccountType.CASH ? <Wallet size={18} style={{ color: neonColor }} /> : <CreditCard size={18} style={{ color: neonColor }} />}
              </div>
            </div>
            
            <div className="z-10 relative text-vibe-text">
              <p className="text-2xl font-mono font-bold tracking-tight drop-shadow-md">
                {currencySymbol} {acc.balance.toLocaleString()}
              </p>
            </div>
          </div>
        )})}
        
        {/* Add Account Placeholder */}
        <div 
            onClick={onAddAccount}
            className="min-w-[60px] h-[160px] rounded-2xl border border-dashed border-vibe-border bg-vibe-panel/50 flex items-center justify-center text-vibe-textMuted hover:border-vibe-accent hover:text-vibe-accent transition-all cursor-pointer hover:bg-vibe-accent/5 group"
        >
          <Plus className="group-hover:scale-125 transition-transform" />
        </div>
      </div>

      {/* Total Budget Card (Global) */}
      <div className="bg-vibe-panel rounded-2xl p-6 border border-vibe-border relative overflow-hidden shadow-lg group backdrop-blur-md">
         {/* Cyber grid background */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
         <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-vibe-accent/10 via-transparent to-transparent opacity-50" />
         
         <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
                <h3 className="text-vibe-text font-bold text-lg">Overall Budget</h3>
                <p className="text-vibe-textMuted text-xs font-mono">GLOBAL SPENDING CAP</p>
            </div>
            <button 
                onClick={onOpenBudgets}
                className="px-4 py-1.5 rounded-lg bg-vibe-accent/10 border border-vibe-accent/30 text-xs font-bold text-vibe-accent hover:bg-vibe-accent/20 hover:text-vibe-text transition-colors font-mono backdrop-blur-sm uppercase tracking-wide"
            >
                Edit Cap
            </button>
         </div>

         <div className="relative z-10">
            <div className="flex justify-between items-end mb-2 font-mono">
                 <span className="text-2xl font-bold text-vibe-text drop-shadow-sm">{currencySymbol}{totalSpentThisMonth.toLocaleString()}</span>
                 <span className="text-sm font-medium text-vibe-textMuted/60">/ {currencySymbol}{monthlyBudgetLimit.toLocaleString()}</span>
            </div>
            
            <div className="h-4 w-full bg-black/50 rounded-full overflow-hidden border border-white/5 relative">
                <div 
                    className={`h-full rounded-full transition-all duration-1000 relative bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-600 shadow-[0_0_15px_rgba(16,185,129,0.3)]`}
                    style={{ 
                        width: `${Math.min(totalBudgetPercent, 100)}%`,
                    }}
                >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                    <div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-streak" 
                        style={{ backgroundSize: '200% 100%', animationDuration: '3s' }} 
                    />
                </div>
            </div>
            <div className="flex justify-between mt-2 font-mono">
                <span className={`text-xs font-bold ${totalBudgetPercent > 90 ? 'text-red-400' : 'text-vibe-textMuted'}`}>{totalBudgetPercent.toFixed(1)}% USED</span>
                <span className="text-xs text-vibe-textMuted uppercase">{new Date().toLocaleDateString('en-US', { month: 'short' })} CYCLE</span>
            </div>
         </div>
      </div>

      {/* Actions Grid */}
      <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={onOpenRecurring}
            className="bg-vibe-panel p-4 rounded-2xl border border-vibe-border hover:border-vibe-accent/50 transition-all text-left group relative overflow-hidden"
          >
              <div className="absolute inset-0 bg-vibe-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-10 h-10 rounded-full bg-vibe-bg flex items-center justify-center text-vibe-accent mb-3 group-hover:scale-110 transition-transform border border-vibe-border group-hover:border-vibe-accent group-hover:shadow-glow relative z-10">
                  <Calendar size={20} />
              </div>
              <h4 className="font-bold text-vibe-text text-sm relative z-10">Recurring</h4>
              <p className="text-xs text-vibe-textMuted mt-1 font-mono relative z-10">SUBS & BILLS</p>
          </button>
          
           <div className="bg-vibe-panel p-4 rounded-2xl border border-vibe-border text-left relative overflow-hidden">
              <h3 className="text-sm font-bold text-vibe-text mb-4">Weekly Flow</h3>
                <div className="h-[60px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                    <Bar dataKey="amt" radius={[4, 4, 4, 4]}>
                        {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 5 ? 'var(--accent)' : 'var(--border)'} />
                        ))}
                    </Bar>
                    </BarChart>
                </ResponsiveContainer>
                </div>
           </div>
      </div>

      {/* Recent Activity Header */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-vibe-text">Recent Log</h3>
          <button 
            onClick={onViewAll}
            className="text-xs text-cyan-400 bg-cyan-900/10 border border-cyan-500/20 px-3 py-1.5 rounded-full font-mono font-bold hover:bg-cyan-900/30 transition-all uppercase tracking-wide hover:shadow-glow-cyan"
          >
             View All
          </button>
        </div>
        <div className="space-y-3">
          {recentTransactions.length === 0 ? (
              <p className="text-sm text-vibe-textMuted italic text-center py-4">No logs found.</p>
          ) : (
            recentTransactions.map(t => (
            <div 
              key={t.id} 
              onClick={() => onTransactionClick(t)}
              className="flex justify-between items-center bg-vibe-panel p-3 rounded-xl border border-vibe-border hover:border-vibe-text/30 hover:bg-vibe-panel/80 transition-all group cursor-pointer active:scale-[0.99] relative overflow-hidden"
            >
              {/* Subtle list item sheen */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-streak opacity-50" style={{ animationDuration: '1s' }} />
              
              <div className="flex items-center gap-3 relative z-10">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                    t.type === 'INCOME' 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-400' 
                }`}>
                  {t.type === 'INCOME' ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
                </div>
                <div>
                  <p className="text-sm font-bold text-vibe-text group-hover:text-vibe-text/80 transition-colors">{t.merchant}</p>
                  <p className="text-[10px] text-vibe-textMuted font-mono">{new Date(t.date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 relative z-10">
                <p className={`font-bold text-sm font-mono ${t.type === 'INCOME' ? 'text-emerald-400' : 'text-vibe-text'}`}>
                    {t.type === 'INCOME' ? '+' : '-'}{currencySymbol}{Math.abs(t.amount).toFixed(2)}
                </p>
                <ChevronRight size={14} className="text-vibe-border group-hover:text-vibe-text transition-colors" />
              </div>
            </div>
          )))}
        </div>
      </div>

    </div>
  );
};

export default Overview;
