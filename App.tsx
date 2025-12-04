
import React, { useState, useEffect } from 'react';
import { Award, Zap, X } from 'lucide-react';
import Layout from './components/Layout';
import Overview from './components/Overview';
import TransactionsList from './components/TransactionsList';
import AddTransaction from './components/AddTransaction';
import AddAccountModal from './components/AddAccountModal';
import Insights from './components/Insights';
import Settings from './components/Settings';
import BudgetManager from './components/BudgetManager';
import RecurringManager from './components/RecurringManager';
import Rewards from './components/Rewards';
import ProfileModal from './components/ProfileModal';
import StartupScreen from './components/StartupScreen';
import Onboarding from './components/Onboarding';
import GlobalSearch from './components/GlobalSearch';
import AccountDetailsModal from './components/AccountDetailsModal';
import { INITIAL_ACCOUNTS, MOCK_TRANSACTIONS, CATEGORIES as INITIAL_CATEGORIES, MOCK_BUDGETS, MOCK_RECURRING, INITIAL_GAMIFICATION_STATE, INITIAL_USER_PROFILE, CURRENCIES } from './constants';
import { Transaction, Account, BackupFrequency, UserGamification, UserProfile, Budget, Category, AccountType, RecurringExpense } from './types';
import { updateStreakOnLoad, processTransactionGamification } from './services/gamification';

const App: React.FC = () => {
  // App Logic State
  // Lazily determine if this is the first launch to optimize StartupScreen duration
  const [isFirstLaunch] = useState(() => {
    if (typeof window !== 'undefined') {
       return localStorage.getItem('vibe_has_launched') !== 'true';
    }
    return true;
  });

  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // State Management
  const [activeTab, setActiveTab] = useState('overview');
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');
  
  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAddAccountModalOpen, setIsAddAccountModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isRecurringModalOpen, setIsRecurringModalOpen] = useState(false);
  const [isRewardsModalOpen, setIsRewardsModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  
  // Data
  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [budgets, setBudgets] = useState<Budget[]>(MOCK_BUDGETS);
  const [monthlyBudgetLimit, setMonthlyBudgetLimit] = useState(3000); // Global Overall Budget
  const [recurring, setRecurring] = useState(MOCK_RECURRING);
  const [backupFrequency, setBackupFrequency] = useState<BackupFrequency>('OFF');
  const [gamification, setGamification] = useState<UserGamification>(INITIAL_GAMIFICATION_STATE);
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [currentTheme, setCurrentTheme] = useState('theme-neon');
  
  // Global Currency State
  const [currentCurrencyCode, setCurrentCurrencyCode] = useState('USD');
  const currencySymbol = CURRENCIES.find(c => c.code === currentCurrencyCode)?.symbol || '$';
  
  // Editing State
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // Toast State for Gamification
  const [toastMessage, setToastMessage] = useState<{title: string, msg: string} | null>(null);

  // Initialization Effect
  useEffect(() => {
    // Check streaks on app load
    setGamification(prev => updateStreakOnLoad(prev));
  }, []);

  // Theme Effect
  useEffect(() => {
    // Remove all previous theme classes
    document.documentElement.classList.remove('theme-neon', 'theme-light', 'theme-amoled', 'theme-midnight');
    // Add new theme class
    document.documentElement.classList.add(currentTheme);
  }, [currentTheme]);

  // Auto-dismiss toast
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Handle Splash Screen Finish
  const handleSplashComplete = () => {
    // Determine next screen based on initialized state
    if (isFirstLaunch) {
        setShowOnboarding(true);
    } else {
        setShowOnboarding(false);
    }
    setShowSplash(false);
  };

  // Handle Onboarding Completion
  const handleOnboardingComplete = (currency: string, monthlyBudget: number, smsEnabled: boolean) => {
    try {
        localStorage.setItem('vibe_has_launched', 'true');
    } catch (e) {
        console.error("Local Storage failed", e);
    }
    
    setCurrentCurrencyCode(currency);
    setMonthlyBudgetLimit(monthlyBudget);

    // FRESH START LOGIC
    if (isFirstLaunch) {
        let newTransactions: Transaction[] = [];
        let newRecurring: RecurringExpense[] = [];
        let newBudgets: Budget[] = [];
        let newAccounts: Account[] = [...INITIAL_ACCOUNTS];

        if (smsEnabled) {
             // Simulate SMS Parsing Results
             const smsAccount: Account = { 
                 id: 'acc_sms_parsed', 
                 name: 'Chase Sapphire', 
                 type: AccountType.CREDIT, 
                 balance: -840.50, 
                 currency: currency, 
                 color: '#1D4ED8' 
             };
             
             newAccounts = [...newAccounts, smsAccount];

             newTransactions = [
                 { id: 'tx_sms_1', amount: 15.99, type: 'EXPENSE', date: new Date(Date.now() - 86400000 * 2).toISOString(), merchant: 'Netflix', categoryId: 'cat_entertainment', accountId: smsAccount.id, source: 'SMS', notes: 'Auto-detected via SMS' },
                 { id: 'tx_sms_2', amount: 42.15, type: 'EXPENSE', date: new Date(Date.now() - 86400000 * 5).toISOString(), merchant: 'Whole Foods', categoryId: 'cat_groceries', accountId: smsAccount.id, source: 'SMS', notes: 'Auto-detected via SMS' },
                 { id: 'tx_sms_3', amount: 12.50, type: 'EXPENSE', date: new Date(Date.now() - 86400000 * 1).toISOString(), merchant: 'Uber', categoryId: 'cat_transport', accountId: smsAccount.id, source: 'SMS', notes: 'Auto-detected via SMS' },
             ];

             newRecurring = [
                 { id: 'rec_sms_1', merchant: 'Netflix', amount: 15.99, frequency: 'MONTHLY', nextDueDate: new Date(Date.now() + 86400000 * 25).toISOString(), categoryId: 'cat_entertainment', accountId: smsAccount.id }
             ];
             
             setToastMessage({ title: 'SMS Data Synced', msg: '3 Transactions & 1 Account detected.' });
        } else {
             // Clean Start - Reset default account balances to 0 for a fresh feel
             newAccounts = INITIAL_ACCOUNTS.map(a => ({ ...a, balance: 0 }));
             setToastMessage({ title: 'Workspace Ready', msg: 'Tap the center (+) button to log your first expense.' });
        }

        // Apply Fresh State
        setTransactions(newTransactions);
        setRecurring(newRecurring);
        setBudgets(newBudgets);
        setAccounts(newAccounts);
    }

    setShowOnboarding(false);
  };

  // Handle Reset / Terminate Session
  const handleTerminateSession = () => {
      if (confirm('WARNING: This will reset the app interface simulation and clear local preferences. Continue?')) {
          localStorage.removeItem('vibe_has_launched');
          window.location.reload();
      }
  };

  // Handle Data Export
  const handleExportData = () => {
    const headers = ['Date', 'Merchant', 'Amount', 'Type', 'Category', 'Account', 'Notes'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => [
        t.date,
        `"${t.merchant.replace(/"/g, '""')}"`, // Escape quotes
        t.amount,
        t.type,
        categories.find(c => c.id === t.categoryId)?.name || 'Unknown',
        accounts.find(a => a.id === t.accountId)?.name || 'Unknown',
        `"${(t.notes || '').replace(/"/g, '""')}"`
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `vibeflow_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setToastMessage({ title: 'Export Complete', msg: 'Your data has been downloaded.' });
  };

  // Handle Clear Data
  const handleClearData = () => {
      if(confirm('Are you sure you want to clear all cache? This will reset your data to default.')) {
          setTransactions(MOCK_TRANSACTIONS);
          setAccounts(INITIAL_ACCOUNTS);
          setBudgets(MOCK_BUDGETS);
          setRecurring(MOCK_RECURRING);
          setToastMessage({ title: 'System Reset', msg: 'Local cache has been purged.' });
      }
  };

  // Auto Backup Simulation
  useEffect(() => {
    if (backupFrequency === 'OFF') return;

    const intervals: Record<string, number> = {
        'HOURLY': 1000 * 60 * 60,
        '12H': 1000 * 60 * 60 * 12,
        'DAILY': 1000 * 60 * 60 * 24
    };
    
    const timer = setInterval(() => {
        console.log(`[Auto Backup] Data saved at ${new Date().toLocaleTimeString()}`);
    }, intervals[backupFrequency]);

    return () => clearInterval(timer);
  }, [backupFrequency]);

  // Handle Add Account
  const handleAddAccount = (newAccount: Omit<Account, 'id'>) => {
    const account: Account = {
        ...newAccount,
        id: Math.random().toString(36).substr(2, 9),
    };
    setAccounts(prev => [...prev, account]);
    setIsAddAccountModalOpen(false);
  };

  // Handle Add Category
  const handleAddCategory = (newCategory: Omit<Category, 'id'>) => {
    const category: Category = {
      ...newCategory,
      id: `cat_${Math.random().toString(36).substr(2, 9)}`,
      isCustom: true
    };
    setCategories(prev => [...prev, category]);
  };

  // Handle Add or Update Transaction
  const handleSaveTransaction = (txData: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
        // Update existing
        const updatedTx: Transaction = {
            ...editingTransaction,
            ...txData
        };
        
        setTransactions(prev => prev.map(t => t.id === updatedTx.id ? updatedTx : t));
        setEditingTransaction(null);
    } else {
        // Create new
        const transaction: Transaction = {
          ...txData,
          id: Math.random().toString(36).substr(2, 9),
        };
    
        setTransactions(prev => [transaction, ...prev]);
    
        // Update account balance (Simulated)
        setAccounts(prev => prev.map(acc => {
          if (acc.id === transaction.accountId) {
            const amountChange = transaction.type === 'INCOME' 
              ? transaction.amount 
              : -transaction.amount;
            return { ...acc, balance: acc.balance + amountChange };
          }
          return acc;
        }));
    
        // Update Budget Spent if expense (Simulated)
        if (transaction.type === 'EXPENSE') {
            setBudgets(prev => prev.map(b => {
                if (b.categoryId === transaction.categoryId) {
                    return { ...b, spent: b.spent + transaction.amount };
                }
                return b;
            }));
        }

        // Gamification Processing
        const { newState, newBadges } = processTransactionGamification(gamification, transaction, transactions.length);
        setGamification(newState);
        
        if (newBadges.length > 0) {
            setToastMessage({
                title: 'Badge Unlocked!',
                msg: `You earned: ${newBadges[0].name}`
            });
        }
    }
    
    setIsAddModalOpen(false);
  };
  
  const handleDeleteTransaction = (id: string) => {
      setTransactions(prev => prev.filter(t => t.id !== id));
      setEditingTransaction(null);
      setIsAddModalOpen(false);
  };
  
  const openEditModal = (transaction: Transaction) => {
      setEditingTransaction(transaction);
      setIsAddModalOpen(true);
  };
  
  const handleCloseModal = () => {
      setIsAddModalOpen(false);
      setEditingTransaction(null);
  };

  // Views Render
  const renderView = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <Overview 
            accounts={accounts} 
            transactions={transactions} 
            budgets={budgets} 
            monthlyBudgetLimit={monthlyBudgetLimit}
            gamification={gamification}
            userProfile={userProfile}
            currencySymbol={currencySymbol}
            onAddClick={() => setIsAddModalOpen(true)}
            onOpenBudgets={() => setIsBudgetModalOpen(true)}
            onOpenRecurring={() => setIsRecurringModalOpen(true)}
            onOpenRewards={() => setIsRewardsModalOpen(true)}
            onProfileClick={() => setIsProfileModalOpen(true)}
            onTransactionClick={openEditModal}
            onAddAccount={() => setIsAddAccountModalOpen(true)}
            onViewAll={() => setActiveTab('transactions')}
            searchTerm={globalSearchTerm}
            onAccountClick={setSelectedAccount}
          />
        );
      case 'transactions':
        return (
          <TransactionsList 
            transactions={transactions} 
            categories={categories} 
            accounts={accounts}
            onTransactionClick={openEditModal}
            currencySymbol={currencySymbol}
            searchTerm={globalSearchTerm}
          />
        );
      case 'insights':
        return (
          <Insights 
            transactions={transactions} 
            categories={categories} 
            accounts={accounts}
            currencySymbol={currencySymbol}
            searchTerm={globalSearchTerm}
          />
        );
      case 'settings':
        return (
          <Settings 
            recurringCount={recurring.length} 
            backupFrequency={backupFrequency}
            onBackupChange={setBackupFrequency}
            gamificationEnabled={gamification.enabled}
            onGamificationToggle={(enabled) => setGamification(prev => ({ ...prev, enabled }))}
            currentCurrency={currentCurrencyCode}
            onCurrencyChange={setCurrentCurrencyCode}
            onTerminate={handleTerminateSession}
            onOpenAlerts={() => setIsRecurringModalOpen(true)}
            currentTheme={currentTheme}
            onThemeChange={setCurrentTheme}
            onProfileEdit={() => setIsProfileModalOpen(true)}
            onExportData={handleExportData}
            onClearData={handleClearData}
          />
        );
      default: return null;
    }
  };

  // 1. Show Splash first
  if (showSplash) {
    return <StartupScreen onComplete={handleSplashComplete} isFirstLaunch={isFirstLaunch} />;
  }

  // 2. Then show Onboarding if needed
  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  // 3. Finally show the App
  return (
    <>
      <Layout 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onAddClick={() => {
            setEditingTransaction(null);
            setIsAddModalOpen(true);
        }}
        header={
          <GlobalSearch 
            searchTerm={globalSearchTerm} 
            onSearchChange={setGlobalSearchTerm} 
          />
        }
      >
        {renderView()}
      </Layout>

      <AddTransaction 
        isOpen={isAddModalOpen} 
        onClose={handleCloseModal} 
        onSave={handleSaveTransaction}
        onDelete={handleDeleteTransaction}
        accounts={accounts}
        categories={categories}
        onAddCategory={handleAddCategory}
        onAddAccount={() => setIsAddAccountModalOpen(true)}
        transactionToEdit={editingTransaction}
        currencySymbol={currencySymbol}
      />
      
      <AddAccountModal
        isOpen={isAddAccountModalOpen}
        onClose={() => setIsAddAccountModalOpen(false)}
        onSave={handleAddAccount}
        currencySymbol={currencySymbol}
      />

      <BudgetManager 
        isOpen={isBudgetModalOpen}
        onClose={() => setIsBudgetModalOpen(false)}
        budgets={budgets}
        categories={categories}
        onSave={setBudgets}
        monthlyBudgetLimit={monthlyBudgetLimit}
        onUpdateMonthlyBudget={setMonthlyBudgetLimit}
        currencySymbol={currencySymbol}
      />

      <RecurringManager 
        isOpen={isRecurringModalOpen}
        onClose={() => setIsRecurringModalOpen(false)}
        recurring={recurring}
        categories={categories}
        accounts={accounts}
        onSave={setRecurring}
        currencySymbol={currencySymbol}
      />

      <Rewards 
        isOpen={isRewardsModalOpen}
        onClose={() => setIsRewardsModalOpen(false)}
        gamification={gamification}
      />
      
      <ProfileModal 
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={userProfile}
        onSave={setUserProfile}
      />

      <AccountDetailsModal 
        isOpen={!!selectedAccount}
        onClose={() => setSelectedAccount(null)}
        account={selectedAccount}
        transactions={transactions}
        currencySymbol={currencySymbol}
      />

      {/* Gamification/Notification Toast */}
      {toastMessage && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top fade-in duration-300">
            <div className="glass-panel border-vibe-accent/30 rounded-2xl p-4 flex items-center gap-4 min-w-[320px] shadow-glow bg-vibe-panel/90 backdrop-blur-xl relative">
                <button 
                  onClick={() => setToastMessage(null)}
                  className="absolute top-2 right-2 text-vibe-textMuted hover:text-vibe-text transition-colors"
                >
                  <X size={14} />
                </button>

                <div className="w-12 h-12 rounded-full bg-vibe-accent/20 flex items-center justify-center text-vibe-accent animate-pulse shrink-0">
                    <Award size={24} />
                </div>
                <div className="flex-1 pr-4">
                    <h4 className="font-bold text-vibe-text text-sm">{toastMessage.title}</h4>
                    <p className="text-xs text-vibe-textMuted leading-tight mt-0.5">{toastMessage.msg}</p>
                </div>
            </div>
        </div>
      )}
    </>
  );
};

export default App;
