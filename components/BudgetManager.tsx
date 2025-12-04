
import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle, Plus, Trash2 } from 'lucide-react';
import { Budget, Category } from '../types';

interface BudgetManagerProps {
  isOpen: boolean;
  onClose: () => void;
  budgets: Budget[];
  categories: Category[];
  onSave: (budgets: Budget[]) => void;
  monthlyBudgetLimit: number;
  onUpdateMonthlyBudget: (limit: number) => void;
  currencySymbol: string;
}

const BudgetManager: React.FC<BudgetManagerProps> = ({ 
  isOpen, 
  onClose, 
  budgets, 
  categories, 
  onSave, 
  monthlyBudgetLimit, 
  onUpdateMonthlyBudget, 
  currencySymbol 
}) => {
  const [localBudgets, setLocalBudgets] = useState<Budget[]>(JSON.parse(JSON.stringify(budgets)));
  const [localGlobalLimit, setLocalGlobalLimit] = useState(monthlyBudgetLimit.toString());

  // Sync state when props change
  useEffect(() => {
    setLocalGlobalLimit(monthlyBudgetLimit.toString());
    setLocalBudgets(JSON.parse(JSON.stringify(budgets)));
  }, [monthlyBudgetLimit, budgets, isOpen]);

  if (!isOpen) return null;

  const handleUpdateCategoryLimit = (id: string, newLimit: string) => {
    setLocalBudgets(prev => prev.map(b => 
      b.id === id ? { ...b, limit: parseFloat(newLimit) || 0 } : b
    ));
  };

  const handleAddBudget = (categoryId: string) => {
    // Check if budget already exists
    if (localBudgets.find(b => b.categoryId === categoryId)) return;

    const newBudget: Budget = {
      id: `budget_${Math.random().toString(36).substr(2, 9)}`,
      categoryId,
      limit: 500, // Default start
      spent: 0,
      period: 'MONTHLY'
    };
    setLocalBudgets([...localBudgets, newBudget]);
  };

  const handleDeleteBudget = (id: string) => {
    setLocalBudgets(prev => prev.filter(b => b.id !== id));
  };

  const handleSave = () => {
    onUpdateMonthlyBudget(parseFloat(localGlobalLimit) || 0);
    onSave(localBudgets);
    onClose();
  };

  const availableCategories = categories.filter(c => !localBudgets.find(b => b.categoryId === c.id));

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#050505] rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl border border-vibe-border h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-vibe-border/50">
          <div>
            <h2 className="text-xl font-bold text-vibe-text uppercase tracking-tight">Budget_Control</h2>
            <p className="text-xs text-vibe-textMuted font-mono">GLOBAL & CATEGORY LIMITS</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-black text-vibe-textMuted">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Global Budget Setting */}
          <div className="bg-[#111] p-5 rounded-2xl border border-vibe-border shadow-glow">
              <label className="text-xs font-bold text-vibe-accent uppercase tracking-widest font-mono mb-2 block">
                  Overall Monthly Cap
              </label>
              <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-vibe-text font-mono">{currencySymbol}</span>
                  <input 
                      type="number" 
                      value={localGlobalLimit}
                      onChange={(e) => setLocalGlobalLimit(e.target.value)}
                      className="bg-transparent text-3xl font-bold text-white w-full focus:outline-none border-b border-vibe-border focus:border-vibe-accent transition-colors font-mono"
                      placeholder="0"
                  />
              </div>
              <p className="text-[10px] text-vibe-textMuted mt-2 font-mono">
                  This acts as your primary hard limit for all spending.
              </p>
          </div>

          <div className="h-[1px] bg-vibe-border/50 w-full"></div>

          {/* Active Category Budgets */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-vibe-textMuted uppercase tracking-widest font-mono">Category Breakdown</h3>
            
            {localBudgets.length === 0 && (
                <p className="text-sm text-vibe-textMuted italic">No category specific limits set.</p>
            )}

            {localBudgets.map(budget => {
              const category = categories.find(c => c.id === budget.categoryId);
              if (!category) return null;
              
              const percent = budget.limit > 0 ? Math.min((budget.spent / budget.limit) * 100, 100) : 0;
              const isOver = budget.spent > budget.limit;
              
              // Progressive Colors
              let progressColor = category.color;
              if (percent >= 100) progressColor = '#EF4444'; // Red
              else if (percent >= 85) progressColor = '#F97316'; // Orange

              return (
                <div key={budget.id} className="bg-black rounded-xl p-4 border border-vibe-border shadow-md">
                   <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-3">
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs shadow-sm border border-white/10"
                            style={{ backgroundColor: category.color }}
                          >
                             {category.name.substring(0, 1)}
                          </div>
                          <span className="font-bold text-vibe-text uppercase text-sm tracking-wide">{category.name}</span>
                      </div>
                      <button onClick={() => handleDeleteBudget(budget.id)} className="text-vibe-textMuted hover:text-vibe-danger">
                          <Trash2 size={16} />
                      </button>
                   </div>

                   <div className="flex items-center gap-4 mb-2">
                      <div className="flex-1">
                          <label className="text-[10px] text-vibe-textMuted uppercase font-bold font-mono">Sub-Limit</label>
                          <div className="flex items-center gap-1 border-b border-vibe-border focus-within:border-vibe-accent transition-colors">
                              <span className="text-vibe-textMuted font-mono">{currencySymbol}</span>
                              <input 
                                type="number" 
                                value={budget.limit} 
                                onChange={(e) => handleUpdateCategoryLimit(budget.id, e.target.value)}
                                className="bg-transparent w-full py-1 text-vibe-text font-bold focus:outline-none font-mono"
                              />
                          </div>
                      </div>
                      <div className="text-right">
                         <span className="text-[10px] text-vibe-textMuted uppercase font-bold block font-mono">Spent</span>
                         <span className={`font-bold font-mono ${isOver ? 'text-vibe-danger' : 'text-vibe-text'}`}>{currencySymbol}{budget.spent}</span>
                      </div>
                   </div>

                   {/* Progress Bar */}
                   <div className="h-2 w-full bg-[#111] rounded-full overflow-hidden mt-2 border border-white/5">
                      <div 
                        className="h-full rounded-full transition-all duration-500 relative"
                        style={{ 
                          width: `${percent}%`,
                          backgroundColor: progressColor,
                          boxShadow: `0 0 10px ${progressColor}50`
                        }}
                      >
                         {/* Shine effect */}
                         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full animate-streak" />
                      </div>
                   </div>
                   <div className="flex justify-end mt-1">
                      <span className={`text-[9px] font-mono font-bold ${percent > 90 ? 'text-red-400' : 'text-vibe-textMuted'}`}>
                          {percent.toFixed(0)}% USED
                      </span>
                   </div>
                </div>
              );
            })}
          </div>

          {/* Add New Budget */}
          {availableCategories.length > 0 && (
              <div className="pt-2">
                  <h3 className="text-xs font-bold text-vibe-textMuted mb-3 font-mono uppercase">Add_Category_Track</h3>
                  <div className="flex flex-wrap gap-2">
                      {availableCategories.map(cat => (
                          <button
                            key={cat.id}
                            onClick={() => handleAddBudget(cat.id)}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black border border-vibe-border hover:border-vibe-accent hover:text-vibe-accent transition-all text-xs font-bold text-vibe-text uppercase tracking-wide"
                          >
                              <Plus size={14} />
                              {cat.name}
                          </button>
                      ))}
                  </div>
              </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-vibe-border bg-[#050505] sticky bottom-0">
          <button
            onClick={handleSave}
            className="w-full py-4 bg-vibe-accent text-white font-bold rounded-xl shadow-glow active:scale-[0.98] transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
          >
            <Save size={18} />
            Update_Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetManager;
