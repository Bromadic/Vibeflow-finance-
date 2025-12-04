
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  X, Camera, Sparkles, Loader2, Check, Trash2, Plus, Palette, RotateCw, 
  Image as ImageIcon, Receipt, Smartphone, FileDown, Keyboard, 
  Calendar as CalendarIcon, Paperclip, ArrowRightLeft, ArrowDownRight, ArrowUpRight,
  Tag, Utensils, Car, Zap, ShoppingBag, HeartPulse, Plane, GraduationCap, 
  Cat, Film, Gift, Music, Briefcase, Coffee, Globe, Home, Wifi, Monitor, Gamepad
} from 'lucide-react';
import { Account, Transaction, TransactionType, Category } from '../types';
import { analyzeReceiptImage } from '../services/geminiService';

interface AddTransactionProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: Omit<Transaction, 'id'>) => void;
  onDelete?: (id: string) => void;
  accounts: Account[];
  categories: Category[];
  onAddCategory: (category: Omit<Category, 'id'>) => void;
  onAddAccount: () => void;
  transactionToEdit?: Transaction | null;
  currencySymbol: string;
}

const AVAILABLE_ICONS = [
  'Tag', 'Utensils', 'Car', 'Zap', 'ShoppingBag', 'Home', 'Wifi', 
  'HeartPulse', 'Plane', 'GraduationCap', 'Cat', 'Film', 'Gift', 
  'Music', 'Briefcase', 'Coffee', 'Globe', 'Smartphone', 'Monitor', 'Gamepad'
];

const AddTransaction: React.FC<AddTransactionProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  onDelete, 
  accounts, 
  categories, 
  onAddCategory, 
  onAddAccount, 
  transactionToEdit,
  currencySymbol
}) => {
  const [amount, setAmount] = useState('');
  const [merchant, setMerchant] = useState('');
  const [type, setType] = useState<TransactionType>('EXPENSE');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [source, setSource] = useState<'MANUAL' | 'SMS' | 'IMPORT' | 'AI_SCAN'>('MANUAL');
  
  // Custom Category State
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('#F472B6');
  const [newCategoryIcon, setNewCategoryIcon] = useState('Tag');
  const [isIconPickerOpen, setIsIconPickerOpen] = useState(false);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const manualInputRef = useRef<HTMLInputElement>(null);

  // Initialize/Reset Form State
  useEffect(() => {
    if (isOpen) {
        setIsDeleting(false); // Always reset delete animation state on open
        
        if (transactionToEdit) {
            setAmount(transactionToEdit.amount.toString());
            setMerchant(transactionToEdit.merchant);
            setType(transactionToEdit.type);
            setCategoryId(transactionToEdit.categoryId);
            setAccountId(transactionToEdit.accountId);
            setDate(transactionToEdit.date.split('T')[0]);
            setNotes(transactionToEdit.notes || '');
            setReceiptImage(transactionToEdit.receiptUrl || null);
            setSource(transactionToEdit.source || 'MANUAL');
        } else {
            // Reset for new transaction
            setAmount('');
            setMerchant('');
            setType('EXPENSE');
            // Default to first available option but don't force if empty
            if (categories.length > 0) setCategoryId(categories[0].id);
            if (accounts.length > 0) setAccountId(accounts[0].id);
            
            setDate(new Date().toISOString().split('T')[0]);
            setNotes('');
            setReceiptImage(null);
            setSource('MANUAL');
            setIsCreatingCategory(false);
            setNewCategoryIcon('Tag');
            setNewCategoryColor('#F472B6');
            setNewCategoryName('');
        }
    }
  }, [isOpen, transactionToEdit, categories, accounts]);

  // Dynamic Theme based on Transaction Type
  const theme = useMemo(() => {
    switch (type) {
      case 'INCOME': return {
        main: 'emerald',
        text: 'text-emerald-500',
        bg: 'bg-emerald-500',
        bgSoft: 'bg-emerald-500/10',
        border: 'border-emerald-500/30',
        borderFocus: 'focus:border-emerald-500',
        shadow: 'shadow-[0_0_20px_rgba(16,185,129,0.4)]',
        gradient: 'from-emerald-500/20',
        icon: <ArrowDownRight size={14} strokeWidth={2.5} />
      };
      case 'TRANSFER': return {
        main: 'blue',
        text: 'text-blue-500',
        bg: 'bg-blue-500',
        bgSoft: 'bg-blue-500/10',
        border: 'border-blue-500/30',
        borderFocus: 'focus:border-blue-500',
        shadow: 'shadow-[0_0_20px_rgba(59,130,246,0.4)]',
        gradient: 'from-blue-500/20',
        icon: <ArrowRightLeft size={14} strokeWidth={2.5} />
      };
      case 'EXPENSE':
      default: return {
        main: 'rose',
        text: 'text-rose-500',
        bg: 'bg-rose-500',
        bgSoft: 'bg-rose-500/10',
        border: 'border-rose-500/30',
        borderFocus: 'focus:border-rose-500',
        shadow: 'shadow-[0_0_20px_rgba(244,63,94,0.4)]',
        gradient: 'from-rose-500/20',
        icon: <ArrowUpRight size={14} strokeWidth={2.5} />
      };
    }
  }, [type]);

  if (!isOpen) return null;

  const renderIcon = (name: string, size = 16) => {
    switch (name) {
        case 'Utensils': return <Utensils size={size} />;
        case 'Car': return <Car size={size} />;
        case 'Zap': return <Zap size={size} />;
        case 'ShoppingBag': return <ShoppingBag size={size} />;
        case 'Home': return <Home size={size} />;
        case 'Wifi': return <Wifi size={size} />;
        case 'HeartPulse': return <HeartPulse size={size} />;
        case 'Plane': return <Plane size={size} />;
        case 'GraduationCap': return <GraduationCap size={size} />;
        case 'Cat': return <Cat size={size} />;
        case 'Film': return <Film size={size} />;
        case 'Gift': return <Gift size={size} />;
        case 'Music': return <Music size={size} />;
        case 'Briefcase': return <Briefcase size={size} />;
        case 'Coffee': return <Coffee size={size} />;
        case 'Globe': return <Globe size={size} />;
        case 'Smartphone': return <Smartphone size={size} />;
        case 'Monitor': return <Monitor size={size} />;
        case 'Gamepad': return <Gamepad size={size} />;
        default: return <Tag size={size} />;
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    setSource('AI_SCAN'); 
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const result = reader.result as string;
        setReceiptImage(result); 

        const base64 = result.split(',')[1];
        try {
          const analysis = await analyzeReceiptImage(base64);
          
          if (analysis.amount) setAmount(analysis.amount.toString());
          if (analysis.merchant) setMerchant(analysis.merchant);
          
          if (analysis.date) {
              try {
                  const parsedDate = new Date(analysis.date);
                  if (!isNaN(parsedDate.getTime())) {
                      setDate(parsedDate.toISOString().split('T')[0]);
                  }
              } catch (e) {
                  console.warn("Could not parse AI date:", analysis.date);
              }
          }
          
          if (analysis.summary && !notes) setNotes(analysis.summary);
          
          if (analysis.categoryGuess) {
            const matchedCat = categories.find(c => 
              c.name.toLowerCase().includes(analysis.categoryGuess!.toLowerCase())
            );
            if (matchedCat) setCategoryId(matchedCat.id);
          }
          
        } catch (err) {
          console.error("AI Analysis failed but image attached");
        } finally {
          setIsAnalyzing(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setIsAnalyzing(false);
    }
  };

  const handleManualFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
        setReceiptImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveReceipt = () => {
      setReceiptImage(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';
      if (manualInputRef.current) manualInputRef.current.value = '';
      if (!transactionToEdit) setSource('MANUAL'); 
  };

  const handleCreateCategory = () => {
    if (!newCategoryName) return;
    
    onAddCategory({
      name: newCategoryName,
      color: newCategoryColor,
      icon: newCategoryIcon, 
      isCustom: true
    });
    
    setIsCreatingCategory(false);
    setNewCategoryName('');
    setNewCategoryIcon('Tag');
    setNewCategoryColor('#F472B6');
    setIsIconPickerOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      amount: parseFloat(amount),
      merchant,
      type,
      categoryId,
      accountId,
      date: new Date(date).toISOString(),
      notes,
      receiptUrl: receiptImage || undefined,
      source: source
    });
    onClose();
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent bubble up
    
    if (transactionToEdit && onDelete) {
        setIsDeleting(true); // Trigger animation immediately
        
        // Wait for animation to complete before actually deleting
        setTimeout(() => {
            onDelete(transactionToEdit.id);
            if (onClose) onClose();
        }, 300); // Matches CSS transition duration
    }
  };

  return (
    <div className={`fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${isDeleting ? 'opacity-0 pointer-events-none' : 'opacity-100 animate-in fade-in duration-200'}`}>
      <div className={`w-full max-w-lg bg-[#000000] rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl border border-vibe-border max-h-[90vh] overflow-y-auto flex flex-col transition-all duration-300 ease-in-out relative overflow-hidden ${isDeleting ? 'translate-y-[100%] opacity-0 scale-95' : 'translate-y-0 opacity-100 scale-100'}`}>
        
        {/* Ambient Top Glow */}
        <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${theme.gradient} to-transparent pointer-events-none opacity-50`} />

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-vibe-border/50 sticky top-0 bg-[#000000]/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-3">
             <h2 className="text-xl font-bold text-vibe-text uppercase tracking-tight">
                {transactionToEdit ? 'Edit_Log' : 'New_Entry'}
             </h2>
             <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md border ${theme.bgSoft} ${theme.border} ${theme.text} backdrop-blur-md`}>
                  {theme.icon}
                  <span className="text-[10px] font-bold font-mono tracking-wider">{type}</span>
             </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-vibe-panel text-vibe-textMuted transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 relative z-10">
          
          {/* Type Selector */}
          <div className="flex bg-[#050505] rounded-xl p-1 border border-vibe-border">
            <button
              type="button"
              onClick={() => setType('EXPENSE')}
              className={`flex-1 py-3 text-[10px] font-bold rounded-lg transition-all uppercase tracking-wider font-mono flex items-center justify-center gap-2 ${
                type === 'EXPENSE' 
                  ? 'bg-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.4)]' 
                  : 'text-vibe-textMuted hover:text-white hover:bg-white/5 opacity-60 hover:opacity-100'
              }`}
            >
              <ArrowUpRight size={14} />
              EXPENSE
            </button>
            <button
              type="button"
              onClick={() => setType('INCOME')}
              className={`flex-1 py-3 text-[10px] font-bold rounded-lg transition-all uppercase tracking-wider font-mono flex items-center justify-center gap-2 ${
                type === 'INCOME' 
                  ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]' 
                  : 'text-vibe-textMuted hover:text-white hover:bg-white/5 opacity-60 hover:opacity-100'
              }`}
            >
              <ArrowDownRight size={14} />
              INCOME
            </button>
            <button
              type="button"
              onClick={() => setType('TRANSFER')}
              className={`flex-1 py-3 text-[10px] font-bold rounded-lg transition-all uppercase tracking-wider font-mono flex items-center justify-center gap-2 ${
                type === 'TRANSFER' 
                  ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]' 
                  : 'text-vibe-textMuted hover:text-white hover:bg-white/5 opacity-60 hover:opacity-100'
              }`}
            >
              <ArrowRightLeft size={14} />
              TRANSFER
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Amount */}
            <div>
              <label className="text-[10px] font-bold text-vibe-textMuted uppercase ml-1 font-mono">Value</label>
              <div className={`relative mt-1 rounded-xl transition-colors ${theme.bgSoft}`}>
                <span className={`absolute left-4 top-1/2 -translate-y-1/2 font-bold text-xl font-mono ${theme.text}`}>{currencySymbol}</span>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className={`w-full bg-transparent border border-vibe-border rounded-xl py-4 pl-12 pr-4 text-2xl font-bold text-vibe-text focus:outline-none ${theme.borderFocus} transition-all font-mono shadow-inner`}
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Merchant */}
            <div>
              <label className="text-[10px] font-bold text-vibe-textMuted uppercase ml-1 font-mono">Entity / Merchant</label>
              <input
                type="text"
                required
                value={merchant}
                onChange={(e) => setMerchant(e.target.value)}
                className={`w-full mt-1 bg-[#050505] border border-vibe-border rounded-xl px-4 py-3 text-vibe-text focus:outline-none ${theme.borderFocus} transition-colors`}
                placeholder="e.g. CyberBar"
              />
            </div>

            {/* Receipt Image / AI Action */}
            <div className="flex flex-col items-center gap-4 bg-[#0A0A0A] p-4 rounded-xl border border-vibe-border/50">
                {/* Hidden Inputs */}
                <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                />
                <input 
                    type="file" 
                    accept="image/*" 
                    capture="environment" 
                    className="hidden" 
                    ref={cameraInputRef}
                    onChange={handleFileChange}
                />
                <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={manualInputRef}
                    onChange={handleManualFileChange}
                />

                {receiptImage ? (
                    <div className="relative w-full h-40 rounded-lg overflow-hidden border border-vibe-border group">
                        <img src={receiptImage} alt="Receipt" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-3">
                            <div className="flex justify-between items-end">
                                <div className="flex items-center gap-2 text-white font-mono text-xs font-bold">
                                    <Receipt size={14} />
                                    RECEIPT_LINKED
                                </div>
                                <button 
                                    onClick={handleRemoveReceipt}
                                    type="button"
                                    className="p-2 bg-black/50 hover:bg-red-500/20 text-white hover:text-red-400 rounded-lg border border-white/10 transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                        {isAnalyzing && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2 backdrop-blur-sm">
                                <Loader2 className="animate-spin text-vibe-accent" size={24} />
                                <span className="font-bold text-vibe-accent animate-pulse">ANALYZING...</span>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="w-full">
                        {isAnalyzing ? (
                            <div className="w-full py-6 rounded-xl flex flex-col items-center gap-2">
                                <Loader2 className="animate-spin text-vibe-accent" size={24} />
                                <span className="font-bold font-mono text-xs text-vibe-textMuted">NEURAL_SCAN_ACTIVE...</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <button 
                                    type="button"
                                    onClick={() => cameraInputRef.current?.click()}
                                    className={`flex-1 py-3 rounded-lg bg-[#111] border border-vibe-border hover:bg-vibe-panel transition-all group flex flex-col items-center gap-1 ${theme.borderFocus} hover:text-vibe-text`}
                                >
                                    <Camera size={20} className="group-hover:scale-110 transition-transform mb-1 text-vibe-textMuted group-hover:text-vibe-text" />
                                    <span className="font-bold font-mono text-[10px] uppercase tracking-wider text-vibe-textMuted group-hover:text-vibe-text transition-colors flex items-center gap-1">
                                        AI Scan <Sparkles size={8} className="text-vibe-accent" />
                                    </span>
                                </button>

                                <button 
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="flex-1 py-3 rounded-lg bg-[#111] border border-vibe-border hover:bg-vibe-panel text-vibe-textMuted hover:text-vibe-text transition-all group flex flex-col items-center gap-1"
                                >
                                    <ImageIcon size={20} className="group-hover:scale-110 transition-transform mb-1" />
                                    <span className="font-bold font-mono text-[10px] uppercase tracking-wider">Gallery</span>
                                </button>
                                
                                <button 
                                    type="button"
                                    onClick={() => manualInputRef.current?.click()}
                                    className="flex-1 py-3 rounded-lg bg-[#111] border border-vibe-border hover:bg-vibe-panel text-vibe-textMuted hover:text-vibe-text transition-all group flex flex-col items-center gap-1"
                                >
                                    <Paperclip size={20} className="group-hover:scale-110 transition-transform mb-1" />
                                    <span className="font-bold font-mono text-[10px] uppercase tracking-wider">Attach</span>
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Category & Account */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-vibe-textMuted uppercase ml-1 font-mono">Tag</label>
                {isCreatingCategory ? (
                    <div className="mt-2 p-3 bg-[#111] border border-vibe-border/50 rounded-xl space-y-3 animate-in slide-in-from-top-2">
                        <div className="flex gap-2">
                            <div className="relative w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden border border-vibe-border">
                                <input 
                                    type="color"
                                    value={newCategoryColor}
                                    onChange={(e) => setNewCategoryColor(e.target.value)}
                                    className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 p-0 cursor-pointer border-0"
                                />
                            </div>
                            
                            <input 
                                autoFocus
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                placeholder="Category Name"
                                className="flex-1 bg-[#050505] border border-vibe-border rounded-lg px-3 text-sm text-vibe-text focus:border-vibe-accent focus:outline-none"
                            />

                            <button 
                                type="button"
                                onClick={() => setIsIconPickerOpen(!isIconPickerOpen)}
                                className="w-10 h-10 flex items-center justify-center bg-[#050505] border border-vibe-border rounded-lg text-vibe-text hover:border-vibe-accent transition-colors"
                            >
                                {renderIcon(newCategoryIcon, 18)}
                            </button>
                        </div>

                        {isIconPickerOpen && (
                            <div className="grid grid-cols-5 gap-2 p-2 bg-[#050505] rounded-lg border border-vibe-border max-h-32 overflow-y-auto">
                                {AVAILABLE_ICONS.map(icon => (
                                    <button
                                        key={icon}
                                        type="button"
                                        onClick={() => { setNewCategoryIcon(icon); setIsIconPickerOpen(false); }}
                                        className={`p-2 rounded-md flex items-center justify-center transition-all ${newCategoryIcon === icon ? 'bg-vibe-accent text-white' : 'text-vibe-textMuted hover:bg-white/10 hover:text-white'}`}
                                    >
                                        {renderIcon(icon, 16)}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="flex gap-2">
                            <button 
                                type="button" 
                                onClick={handleCreateCategory}
                                className="flex-1 py-2 bg-vibe-accent text-white rounded-lg text-xs font-bold uppercase tracking-wide shadow-glow"
                            >
                                Create
                            </button>
                             <button 
                                type="button" 
                                onClick={() => { setIsCreatingCategory(false); setIsIconPickerOpen(false); }}
                                className="flex-1 py-2 bg-transparent border border-vibe-border text-vibe-textMuted rounded-lg text-xs font-bold uppercase tracking-wide hover:text-white"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex gap-2 mt-1">
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className={`w-full bg-[#050505] border border-vibe-border rounded-xl px-3 py-3 text-vibe-text text-sm focus:outline-none ${theme.borderFocus} appearance-none`}
                        >
                        {categories.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                        </select>
                        <button 
                            type="button" 
                            onClick={() => setIsCreatingCategory(true)}
                            className={`px-3 bg-[#050505] border border-vibe-border rounded-xl text-vibe-textMuted hover:text-white hover:border-white transition-all`}
                        >
                            <Plus size={18} />
                        </button>
                    </div>
                )}
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] font-bold text-vibe-textMuted uppercase ml-1 font-mono">Source</label>
                    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md border text-[10px] font-bold font-mono tracking-wider transition-colors ${
                        source === 'AI_SCAN' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' :
                        source === 'SMS' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                        source === 'IMPORT' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                        'bg-zinc-500/10 border-zinc-500/20 text-zinc-400'
                     }`}>
                        {source === 'AI_SCAN' && <Sparkles size={12} />}
                        {source === 'SMS' && <Smartphone size={12} />}
                        {source === 'IMPORT' && <FileDown size={12} />}
                        {source === 'MANUAL' && <Keyboard size={12} />}
                        <span>{source}</span>
                     </div>
                </div>
                <div className="flex gap-2 mt-1">
                    <select
                    value={accountId}
                    onChange={(e) => setAccountId(e.target.value)}
                    className={`w-full bg-[#050505] border border-vibe-border rounded-xl px-3 py-3 text-vibe-text text-sm focus:outline-none ${theme.borderFocus} appearance-none`}
                    >
                    {accounts.map(a => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                    </select>
                    <button 
                        type="button"
                        onClick={onAddAccount}
                        className="px-3 bg-[#050505] border border-vibe-border rounded-xl text-vibe-textMuted hover:text-white hover:border-white transition-all"
                        title="Add New Source"
                    >
                        <Plus size={18} />
                    </button>
                </div>
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="text-[10px] font-bold text-vibe-textMuted uppercase ml-1 font-mono">Timestamp</label>
              <div className="relative mt-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-vibe-textMuted">
                    <CalendarIcon size={18} />
                </span>
                <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`w-full bg-[#050505] border border-vibe-border rounded-xl px-4 py-3 pl-12 text-vibe-text focus:outline-none ${theme.borderFocus} font-mono`}
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="text-[10px] font-bold text-vibe-textMuted uppercase ml-1 font-mono">Payload_Data</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`w-full mt-1 bg-[#050505] border border-vibe-border rounded-xl px-4 py-3 text-vibe-text text-sm focus:outline-none ${theme.borderFocus} resize-none transition-colors`}
                placeholder="Optional..."
              />
            </div>

            <div className="flex gap-3 pt-2">
                {transactionToEdit && (
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="p-4 bg-[#050505] text-vibe-danger border border-vibe-border rounded-xl hover:bg-vibe-danger/10 transition-colors"
                        title="Delete Transaction"
                    >
                        <Trash2 size={20} />
                    </button>
                )}
                
                <button
                type="submit"
                className={`flex-1 py-4 text-white font-bold rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm ${theme.bg} ${theme.shadow}`}
                >
                    <Check size={20} />
                    {transactionToEdit ? 'Update_Record' : 'Confirm_Tx'}
                </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTransaction;
