
import React, { useState, useMemo } from 'react';
import { ShoppingBag, Coffee, Car, Zap, DollarSign, Smartphone, Sparkles, X, ChevronRight, HeartPulse, Plane, GraduationCap, Cat, Gift, MoreHorizontal, Receipt, Filter, ArrowDownUp, Calendar, Trash2, Search, SlidersHorizontal, Check } from 'lucide-react';
import { Transaction, Category, Account } from '../types';

interface TransactionsListProps {
  transactions: Transaction[];
  categories: Category[];
  accounts: Account[];
  onTransactionClick: (transaction: Transaction) => void;
  currencySymbol: string;
  searchTerm: string;
}

type SortOption = 'DATE_DESC' | 'DATE_ASC' | 'AMOUNT_DESC' | 'AMOUNT_ASC';

const TransactionsList: React.FC<TransactionsListProps> = ({ transactions, categories, accounts, onTransactionClick, currencySymbol, searchTerm }) => {
  const [filterType, setFilterType] = useState<'ALL' | 'EXPENSE' | 'INCOME'>('ALL');
  const [sortOption, setSortOption] = useState<SortOption>('DATE_DESC');
  const [dateRange, setDateRange] = useState<{start: string, end: string}>({ start: '', end: '' });
  const [showFilters, setShowFilters] = useState(false);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Utensils': return <Coffee size={18} />;
      case 'Car': return <Car size={18} />;
      case 'Zap': return <Zap size={18} />;
      case 'DollarSign': return <DollarSign size={18} />;
      case 'ShoppingBag': return <ShoppingBag size={18} />;
      case 'HeartPulse': return <HeartPulse size={18} />;
      case 'Plane': return <Plane size={18} />;
      case 'GraduationCap': return <GraduationCap size={18} />;
      case 'Cat': return <Cat size={18} />;
      case 'Gift': return <Gift size={18} />;
      case 'MoreHorizontal': return <MoreHorizontal size={18} />;
      case 'ShoppingCart': return <ShoppingBag size={18} />;
      case 'Film': return <Sparkles size={18} />;
      default: return <ShoppingBag size={18} />;
    }
  };

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        // Global Search Filter
        const searchLower = searchTerm.toLowerCase();
        const account = accounts.find(a => a.id === t.accountId);
        const category = categories.find(c => c.id === t.categoryId);
        
        const matchesSearch = 
            t.merchant.toLowerCase().includes(searchLower) || 
            (t.notes && t.notes.toLowerCase().includes(searchLower)) ||
            t.amount.toString().includes(searchLower) ||
            (account && account.name.toLowerCase().includes(searchLower)) ||
            (category && category.name.toLowerCase().includes(searchLower));
            
        // Type Filter
        const matchesType = filterType === 'ALL' || t.type === filterType;

        // Date Range Filter
        let matchesDate = true;
        if (dateRange.start) {
            matchesDate = matchesDate && new Date(t.date) >= new Date(dateRange.start);
        }
        if (dateRange.end) {
            // Include the end date fully by setting time to end of day
            const endD = new Date(dateRange.end);
            endD.setHours(23, 59, 59, 999);
            matchesDate = matchesDate && new Date(t.date) <= endD;
        }

        return matchesSearch && matchesType && matchesDate;
      })
      .sort((a, b) => {
          switch (sortOption) {
              case 'DATE_DESC': return new Date(b.date).getTime() - new Date(a.date).getTime();
              case 'DATE_ASC': return new Date(a.date).getTime() - new Date(b.date).getTime();
              case 'AMOUNT_DESC': return b.amount - a.amount;
              case 'AMOUNT_ASC': return a.amount - b.amount;
              default: return 0;
          }
      });
  }, [transactions, searchTerm, filterType, sortOption, dateRange, accounts, categories]);

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleClearFilters = () => {
      setFilterType('ALL');
      setSortOption('DATE_DESC');
      setDateRange({ start: '', end: '' });
  };
  
  const handleQuickDate = (range: 'WEEK' | 'MONTH' | 'LAST_MONTH') => {
      const end = new Date();
      const start = new Date();
      
      if (range === 'WEEK') {
          start.setDate(end.getDate() - 7);
      } else if (range === 'MONTH') {
          start.setDate(1); // First day of current month
      } else if (range === 'LAST_MONTH') {
          start.setMonth(start.getMonth() - 1);
          start.setDate(1);
          end.setDate(0); // Last day of previous month
          end.setHours(23, 59, 59, 999);
      }
      
      setDateRange({
          start: start.toISOString().split('T')[0],
          end: end.toISOString().split('T')[0]
      });
  };

  const hasActiveFilters = filterType !== 'ALL' || dateRange.start !== '' || dateRange.end !== '' || sortOption !== 'DATE_DESC';

  return (
    <div className="p-4 space-y-4">
      <div className="sticky top-0 z-20 pb-2">
        <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-black text-vibe-text uppercase tracking-tight">Data Log</h1>
            <div className="flex gap-2">
                {hasActiveFilters && !showFilters && (
                     <button 
                        onClick={handleClearFilters}
                        className="p-2 rounded-lg bg-vibe-danger/10 border border-vibe-danger/20 text-vibe-danger transition-all hover:bg-vibe-danger/20"
                    >
                        <Trash2 size={20} />
                    </button>
                )}
                <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className={`p-2 rounded-lg border transition-all relative ${showFilters || hasActiveFilters ? 'bg-vibe-accent/10 border-vibe-accent text-vibe-accent' : 'bg-vibe-panel border-vibe-border text-vibe-textMuted hover:text-vibe-text'}`}
                >
                    <Filter size={20} />
                    {hasActiveFilters && <div className="absolute top-1 right-1 w-2 h-2 bg-vibe-accent rounded-full animate-pulse" />}
                </button>
            </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
            <div className="bg-vibe-panel border border-vibe-border rounded-xl p-5 mb-4 animate-in slide-in-from-top-2 space-y-5 shadow-xl">
                {/* Type Filter */}
                <div>
                    <label className="text-xs font-bold text-vibe-textMuted uppercase font-mono mb-2 block tracking-wider">Transaction Type</label>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar">
                        {['ALL', 'EXPENSE', 'INCOME'].map((type) => {
                            let activeClass = 'bg-vibe-neonBlue text-white border-vibe-neonBlue shadow-glow-cyan';
                            if (type === 'INCOME') activeClass = 'bg-vibe-neonGreen text-black border-vibe-neonGreen shadow-glow-green';
                            if (type === 'EXPENSE') activeClass = 'bg-vibe-accent text-white border-vibe-accent shadow-glow';
                            
                            return (
                                <button
                                key={type}
                                onClick={() => setFilterType(type as any)}
                                className={`px-4 py-2 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap uppercase tracking-wider font-mono flex items-center gap-2 ${
                                    filterType === type
                                    ? activeClass
                                    : 'bg-[#050505] border-vibe-border text-vibe-textMuted hover:border-vibe-textMuted hover:text-vibe-text'
                                }`}
                                >
                                {filterType === type && <Check size={12} />}
                                {type}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Sort Option */}
                <div>
                    <label className="text-xs font-bold text-vibe-textMuted uppercase font-mono mb-2 block tracking-wider">Sort Order</label>
                    <div className="relative">
                        <ArrowDownUp className="absolute left-3 top-1/2 -translate-y-1/2 text-vibe-textMuted" size={14} />
                        <select 
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value as SortOption)}
                            className="w-full bg-[#050505] border border-vibe-border rounded-xl pl-9 pr-4 py-3 text-sm text-vibe-text focus:outline-none focus:border-vibe-accent appearance-none font-medium"
                        >
                            <option value="DATE_DESC">Date (Newest First)</option>
                            <option value="DATE_ASC">Date (Oldest First)</option>
                            <option value="AMOUNT_DESC">Amount (High to Low)</option>
                            <option value="AMOUNT_ASC">Amount (Low to High)</option>
                        </select>
                        <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 text-vibe-textMuted rotate-90 pointer-events-none" size={14} />
                    </div>
                </div>

                {/* Date Range */}
                <div>
                     <label className="text-xs font-bold text-vibe-textMuted uppercase font-mono mb-2 block tracking-wider">Time Period</label>
                     
                     {/* Quick Selects */}
                     <div className="flex gap-2 mb-3">
                         <button onClick={() => handleQuickDate('WEEK')} className="px-3 py-1.5 rounded-lg bg-[#050505] border border-vibe-border text-[10px] font-bold text-vibe-textMuted hover:text-vibe-accent hover:border-vibe-accent transition-colors uppercase">Last 7 Days</button>
                         <button onClick={() => handleQuickDate('MONTH')} className="px-3 py-1.5 rounded-lg bg-[#050505] border border-vibe-border text-[10px] font-bold text-vibe-textMuted hover:text-vibe-accent hover:border-vibe-accent transition-colors uppercase">This Month</button>
                         <button onClick={() => handleQuickDate('LAST_MONTH')} className="px-3 py-1.5 rounded-lg bg-[#050505] border border-vibe-border text-[10px] font-bold text-vibe-textMuted hover:text-vibe-accent hover:border-vibe-accent transition-colors uppercase">Last Month</button>
                     </div>

                     <div className="grid grid-cols-2 gap-3">
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-vibe-textMuted uppercase">From</span>
                            <input 
                                type="date" 
                                value={dateRange.start}
                                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                                className="w-full bg-[#050505] border border-vibe-border rounded-xl pl-12 pr-3 py-2.5 text-xs text-vibe-text focus:outline-none focus:border-vibe-accent"
                            />
                        </div>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-vibe-textMuted uppercase">To</span>
                            <input 
                                type="date" 
                                value={dateRange.end}
                                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                                className="w-full bg-[#050505] border border-vibe-border rounded-xl pl-8 pr-3 py-2.5 text-xs text-vibe-text focus:outline-none focus:border-vibe-accent"
                            />
                        </div>
                     </div>
                </div>

                {/* Clear Actions */}
                {hasActiveFilters && (
                    <button 
                        onClick={handleClearFilters}
                        className="w-full py-3 flex items-center justify-center gap-2 text-vibe-danger text-xs font-bold uppercase tracking-wider hover:bg-vibe-danger/10 rounded-xl transition-colors border border-vibe-danger/20"
                    >
                        <Trash2 size={14} />
                        Reset All Filters
                    </button>
                )}
            </div>
        )}
      </div>

      {/* List */}
      <div className="space-y-3 pb-20">
        {filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-50">
            <Search size={48} className="text-vibe-border mb-4" />
            <p className="text-vibe-textMuted font-mono">NO_DATA_FOUND</p>
            {hasActiveFilters && (
                <button onClick={handleClearFilters} className="mt-2 text-vibe-accent text-xs hover:underline uppercase tracking-wide">Clear Filters</button>
            )}
          </div>
        ) : (
          filteredTransactions.map((t) => {
            const category = categories.find(c => c.id === t.categoryId);
            const account = accounts.find(a => a.id === t.accountId);
            const isIncome = t.type === 'INCOME';

            return (
              <div 
                key={t.id} 
                onClick={() => onTransactionClick(t)}
                className="group bg-[#050505] rounded-2xl p-4 flex items-center justify-between border border-vibe-border hover:border-white/20 transition-all hover:bg-[#0A0A0A] cursor-pointer relative overflow-hidden active:scale-[0.99]"
                style={{ '--hover-color': category?.color || '#333' } as React.CSSProperties}
              >
                {/* Hover Glow Background - dynamic color */}
                <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" 
                    style={{ backgroundColor: category?.color }}
                />

                <div className="flex items-center gap-4 relative z-10">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg border border-white/10"
                    style={{ backgroundColor: category?.color || '#333' }}
                  >
                    {getCategoryIcon(category?.icon || '')}
                  </div>
                  <div>
                    <h3 className="font-bold text-vibe-text group-hover:text-white transition-colors">{t.merchant}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-vibe-textMuted font-mono uppercase">
                      <span>{formatDate(t.date)}</span>
                      <span className="text-vibe-border">|</span>
                      <span>{account?.name}</span>
                      {t.source === 'AI_SCAN' && (
                        <span className="flex items-center gap-1 text-vibe-accentSec animate-pulse ml-1">
                           <Sparkles size={8} /> AI
                        </span>
                      )}
                      {t.source === 'SMS' && (
                        <span className="flex items-center gap-1 text-vibe-neonGreen ml-1">
                           <Smartphone size={8} /> SMS
                        </span>
                      )}
                      {t.receiptUrl && (
                         <span className="flex items-center gap-1 text-vibe-neonPurple ml-1">
                            <Receipt size={8} /> IMG
                         </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right relative z-10 flex items-center gap-3">
                  <div>
                    <span className={`font-bold block text-lg tracking-tight font-mono ${isIncome ? 'text-vibe-neonGreen' : 'text-vibe-text'}`}>
                        {isIncome ? '+' : '-'}{currencySymbol}{Math.abs(t.amount).toFixed(2)}
                    </span>
                    <span className="text-[9px] text-vibe-textMuted uppercase tracking-wider font-bold">{category?.name}</span>
                  </div>
                  <ChevronRight size={16} className="text-vibe-border group-hover:text-white transition-colors" />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TransactionsList;
