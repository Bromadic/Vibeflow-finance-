
import React, { useState } from 'react';
import { Shield, Bell, Smartphone, FileText, ChevronRight, LogOut, CheckCircle, AlertTriangle, RefreshCw, Database, Award, Globe, Edit2, Palette, Moon, Sun, Smartphone as SmartphoneIcon, Lock, HardDrive, CloudOff, Download, Trash2, Loader2 } from 'lucide-react';
import { RecurringExpense, BackupFrequency, Currency, UserProfile } from '../types';
import { CURRENCIES } from '../constants';

interface SettingsProps {
    recurringCount: number;
    backupFrequency: BackupFrequency;
    onBackupChange: (freq: BackupFrequency) => void;
    gamificationEnabled: boolean;
    onGamificationToggle: (enabled: boolean) => void;
    currentCurrency: string;
    onCurrencyChange: (code: string) => void;
    onTerminate: () => void;
    onOpenAlerts: () => void;
    currentTheme: string;
    onThemeChange: (theme: string) => void;
    onProfileEdit: () => void;
    onExportData: () => void;
    onClearData: () => void;
}

const Settings: React.FC<SettingsProps> = ({ 
  recurringCount, 
  backupFrequency, 
  onBackupChange, 
  gamificationEnabled, 
  onGamificationToggle,
  currentCurrency,
  onCurrencyChange,
  onTerminate,
  onOpenAlerts,
  currentTheme,
  onThemeChange,
  onProfileEdit,
  onExportData,
  onClearData
}) => {
  const [activeSubpage, setActiveSubpage] = useState<string | null>(null);
  const [showPrivacyDetails, setShowPrivacyDetails] = useState(false);
  const [isRescanning, setIsRescanning] = useState(false);

  const handleRescan = () => {
      setIsRescanning(true);
      setTimeout(() => {
          setIsRescanning(false);
      }, 2000);
  };

  // Settings Summary Subpage Content
  const renderSummary = () => (
    <div className="animate-in slide-in-from-right duration-300">
      <button 
        className="flex items-center gap-2 mb-6 text-vibe-textMuted hover:text-vibe-accent transition-colors"
        onClick={() => setActiveSubpage(null)}
      >
        <ChevronRight className="rotate-180" size={20} />
        <span className="font-medium font-mono text-sm uppercase">Back_to_Root</span>
      </button>
      
      <h2 className="text-3xl font-black text-vibe-text mb-6 uppercase tracking-tight">System_Health</h2>
      
      <div className="bg-vibe-panel rounded-[2rem] p-6 border border-vibe-border space-y-6 shadow-2xl relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-vibe-accent/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>

        <div className="flex items-center justify-between p-4 bg-vibe-bg/40 rounded-xl border border-vibe-border/50 backdrop-blur-sm">
             <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-vibe-success/10 flex items-center justify-center text-vibe-success shadow-[0_0_15px_rgba(16,185,129,0.2)] border border-vibe-success/20">
                     <CheckCircle size={24} />
                 </div>
                 <div>
                     <p className="font-bold text-vibe-text text-lg">Data Sync</p>
                     <p className="text-xs text-vibe-textMuted font-mono">LAST_SYNC: JUST NOW</p>
                 </div>
             </div>
             <span className="px-3 py-1 rounded-full bg-vibe-success/10 text-vibe-success text-[10px] font-bold border border-vibe-success/20 uppercase tracking-wider font-mono">Optimal</span>
        </div>

        <div className="flex items-center justify-between p-4 bg-vibe-bg/40 rounded-xl border border-vibe-border/50 backdrop-blur-sm">
             <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-vibe-warning/10 flex items-center justify-center text-vibe-warning shadow-[0_0_15px_rgba(245,158,11,0.2)] border border-vibe-warning/20">
                     <AlertTriangle size={24} />
                 </div>
                 <div>
                     <p className="font-bold text-vibe-text text-lg">SMS Parser</p>
                     <p className="text-xs text-vibe-textMuted font-mono">STATUS: SIMULATED</p>
                 </div>
             </div>
             <button 
                onClick={handleRescan}
                disabled={isRescanning}
                className="px-3 py-1.5 rounded-lg bg-vibe-bg border border-vibe-border text-xs text-vibe-text hover:border-vibe-accent hover:text-vibe-accent transition-colors font-mono uppercase min-w-[80px] flex justify-center"
             >
                {isRescanning ? <Loader2 className="animate-spin" size={14} /> : 'Re-scan'}
             </button>
        </div>

        <div className="border-t border-vibe-border/50 pt-6">
             <h4 className="text-sm font-bold text-vibe-textMuted uppercase tracking-wider mb-4 font-mono">Quick_Actions</h4>
             <div className="grid grid-cols-2 gap-4">
                 <button 
                    onClick={onClearData}
                    className="p-4 bg-vibe-bg/40 rounded-2xl border border-vibe-border text-vibe-text hover:border-vibe-danger hover:text-vibe-danger hover:shadow-glow transition-all text-left flex flex-col gap-3 group"
                 >
                    <Trash2 size={24} className="group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-sm font-bold">Clear Cache</span>
                 </button>
                 <button 
                    onClick={onExportData}
                    className="p-4 bg-vibe-bg/40 rounded-2xl border border-vibe-border text-vibe-text hover:border-vibe-accent hover:shadow-glow transition-all text-left flex flex-col gap-3 group"
                 >
                    <Download size={24} className="text-vibe-accent group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-bold">Export CSV</span>
                 </button>
             </div>
        </div>
      </div>
    </div>
  );

  if (activeSubpage === 'summary') {
      return <div className="p-4 pt-8 pb-24">{renderSummary()}</div>;
  }

  const themes = [
      { id: 'theme-neon', name: 'Neon Dark', icon: Moon, color: 'bg-[#09090b]' },
      { id: 'theme-light', name: 'Polar White', icon: Sun, color: 'bg-white border' },
      { id: 'theme-amoled', name: 'OLED Black', icon: SmartphoneIcon, color: 'bg-black' },
      { id: 'theme-midnight', name: 'Midnight', icon: Moon, color: 'bg-slate-900' },
  ];

  return (
    <div className="p-4 pt-8 space-y-8 pb-28">
      <div className="flex justify-between items-end">
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-vibe-text to-vibe-textMuted uppercase tracking-tight">
            Config
          </h1>
      </div>

      {/* User Profile Card */}
      <div className="bg-vibe-panel rounded-[2rem] p-6 border border-vibe-border shadow-lg relative overflow-hidden group">
         <div className="absolute inset-0 bg-gradient-to-r from-vibe-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
         <div className="flex items-center gap-5 relative z-10">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-vibe-accent to-purple-800 p-[2px] shadow-glow">
               <div className="w-full h-full rounded-full bg-vibe-bg flex items-center justify-center overflow-hidden">
                  <img src="https://picsum.photos/200" alt="Profile" className="w-full h-full object-cover opacity-90" />
               </div>
            </div>
            <div className="flex-1">
                <h2 className="text-xl font-bold text-vibe-text">Vibe User</h2>
                <p className="text-xs text-vibe-accent font-mono uppercase tracking-wider">Pro_Member_Access</p>
            </div>
            <button 
                onClick={onProfileEdit}
                className="p-3 bg-vibe-bg rounded-full border border-vibe-border hover:border-vibe-accent hover:text-vibe-accent transition-all active:scale-95"
            >
                <Edit2 size={18} />
            </button>
         </div>
      </div>

      {/* Interface Theme Section */}
      <div className="space-y-4">
         <h3 className="text-xs font-bold text-vibe-textMuted uppercase tracking-widest pl-2 font-mono">Interface_Skin</h3>
         <div className="bg-vibe-panel rounded-[1.5rem] p-5 border border-vibe-border">
             <div className="grid grid-cols-2 gap-3">
                 {themes.map(t => (
                     <button
                        key={t.id}
                        onClick={() => onThemeChange(t.id)}
                        className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                            currentTheme === t.id 
                                ? 'border-vibe-accent bg-vibe-accent/10 text-vibe-accent shadow-glow' 
                                : 'border-vibe-border bg-vibe-bg text-vibe-textMuted hover:border-vibe-text'
                        }`}
                     >
                         <div className={`w-8 h-8 rounded-full ${t.color} flex items-center justify-center mb-1 shadow-sm`}>
                             <t.icon size={14} className={currentTheme === t.id ? 'text-vibe-accent' : 'text-vibe-textMuted'} />
                         </div>
                         <span className="text-xs font-bold font-mono uppercase">{t.name}</span>
                     </button>
                 ))}
             </div>
         </div>
      </div>

      {/* Preferences Section */}
      <div className="space-y-4">
         <h3 className="text-xs font-bold text-vibe-textMuted uppercase tracking-widest pl-2 font-mono">Parameters</h3>
         
         <div className="bg-vibe-panel rounded-[1.5rem] overflow-hidden border border-vibe-border">
            
            {/* Currency */}
            <div className="p-5 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-vibe-border/50 group">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-vibe-accentSec/10 text-vibe-accentSec rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.2)] group-hover:shadow-glow-cyan transition-all border border-vibe-accentSec/20">
                        <Globe size={20} />
                    </div>
                    <div>
                        <span className="text-vibe-text font-bold block">Currency</span>
                        <span className="text-xs text-vibe-textMuted font-mono">BASE_UNIT</span>
                    </div>
                </div>
                <div className="relative">
                    <select 
                        value={currentCurrency}
                        onChange={(e) => onCurrencyChange(e.target.value)}
                        className="appearance-none bg-vibe-bg border border-vibe-border text-vibe-text text-sm font-bold rounded-lg pl-3 pr-8 py-2 outline-none focus:border-vibe-accent transition-all cursor-pointer hover:border-vibe-accent/50 font-mono uppercase"
                    >
                        {CURRENCIES.map(c => (
                            <option key={c.code} value={c.code} className="bg-vibe-bg text-vibe-text">
                                {c.code} - {c.symbol}
                            </option>
                        ))}
                    </select>
                    <ChevronRight className="absolute right-2 top-1/2 -translate-y-1/2 text-vibe-textMuted pointer-events-none rotate-90" size={14} />
                </div>
            </div>

            {/* Gamification */}
            <div className="p-5 flex items-center justify-between hover:bg-white/5 transition-colors group">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-fuchsia-500/10 text-fuchsia-400 rounded-xl shadow-[0_0_15px_rgba(217,70,239,0.2)] group-hover:shadow-glow transition-all border border-fuchsia-500/20">
                        <Award size={20} />
                    </div>
                    <div>
                        <span className="text-vibe-text font-bold block">Gamification</span>
                        <span className="text-xs text-vibe-textMuted font-mono">STREAK_MODE</span>
                    </div>
                </div>
                <button 
                    onClick={() => onGamificationToggle(!gamificationEnabled)}
                    className={`w-14 h-8 rounded-full relative transition-all duration-300 border border-transparent ${
                        gamificationEnabled 
                            ? 'bg-vibe-accent shadow-glow' 
                            : 'bg-vibe-bg border-vibe-border'
                    }`}
                >
                    <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-300 shadow-sm ${gamificationEnabled ? 'left-7' : 'left-1'}`} />
                </button>
            </div>
         </div>
      </div>

      {/* Data & Security Section */}
      <div className="space-y-4">
         <h3 className="text-xs font-bold text-vibe-textMuted uppercase tracking-widest pl-2 font-mono">Core_System</h3>
         
         <div className="bg-vibe-panel rounded-[1.5rem] overflow-hidden border border-vibe-border">
            
            {/* App Health */}
            <div 
                className="p-5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors border-b border-vibe-border/50 group"
                onClick={() => setActiveSubpage('summary')}
            >
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl shadow-[0_0_15px_rgba(59,130,246,0.2)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all border border-blue-500/20">
                        <Smartphone size={20} />
                    </div>
                    <span className="text-vibe-text font-bold">Diagnostics</span>
                </div>
                <ChevronRight className="text-vibe-textMuted group-hover:text-vibe-accent transition-colors" size={20} />
            </div>

            {/* Auto Backup */}
            <div className="p-5 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-vibe-border/50 group">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-500/10 text-orange-400 rounded-xl shadow-[0_0_15px_rgba(251,146,60,0.2)] group-hover:shadow-[0_0_20px_rgba(251,146,60,0.4)] transition-all border border-orange-500/20">
                        <Database size={20} />
                    </div>
                    <div>
                        <span className="text-vibe-text font-bold block">Auto Backup</span>
                        <span className="text-xs text-vibe-textMuted font-mono">LOCAL_DUMP</span>
                    </div>
                </div>
                <div className="relative">
                    <select 
                        value={backupFrequency}
                        onChange={(e) => onBackupChange(e.target.value as BackupFrequency)}
                        className="appearance-none bg-vibe-bg border border-vibe-border text-vibe-text text-sm font-bold rounded-lg pl-3 pr-8 py-2 outline-none focus:border-vibe-accent transition-all cursor-pointer hover:border-vibe-accent/50 font-mono uppercase"
                    >
                        <option value="OFF" className="bg-vibe-bg text-vibe-text">Off</option>
                        <option value="HOURLY" className="bg-vibe-bg text-vibe-text">Hourly</option>
                        <option value="12H" className="bg-vibe-bg text-vibe-text">Every 12h</option>
                        <option value="DAILY" className="bg-vibe-bg text-vibe-text">Daily</option>
                    </select>
                    <ChevronRight className="absolute right-2 top-1/2 -translate-y-1/2 text-vibe-textMuted pointer-events-none rotate-90" size={14} />
                </div>
            </div>

            {/* Notifications / Alerts */}
            <div 
                className="p-5 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors border-b border-vibe-border/50 group"
                onClick={onOpenAlerts}
            >
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.2)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all border border-purple-500/20">
                        <Bell size={20} />
                    </div>
                    <div>
                        <span className="text-vibe-text font-bold block">Alerts</span>
                        <span className="text-xs text-vibe-textMuted font-mono">{recurringCount} ACTIVE_JOBS</span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-vibe-accent shadow-glow animate-pulse"></div>
                    <ChevronRight className="text-vibe-textMuted group-hover:text-vibe-accent transition-colors" size={20} />
                </div>
            </div>

            {/* Security Toggle */}
            <div className="transition-all duration-300">
                <div 
                    className={`p-5 flex items-center justify-between cursor-pointer transition-colors group ${showPrivacyDetails ? 'bg-white/5' : 'hover:bg-white/5'}`} 
                    onClick={() => setShowPrivacyDetails(!showPrivacyDetails)}
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-500/10 text-red-400 rounded-xl shadow-[0_0_15px_rgba(239,68,68,0.2)] group-hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all border border-red-500/20">
                            <Shield size={20} />
                        </div>
                        <span className="text-vibe-text font-bold">Privacy</span>
                    </div>
                    <ChevronRight className={`text-vibe-textMuted group-hover:text-vibe-accent transition-all ${showPrivacyDetails ? 'rotate-90' : ''}`} size={20} />
                </div>
                
                {/* Privacy Expanded Details */}
                {showPrivacyDetails && (
                    <div className="p-5 pt-0 bg-white/5 border-t border-vibe-border/30 animate-in slide-in-from-top-2">
                        <div className="grid grid-cols-2 gap-3 mt-4">
                            <div className="p-3 rounded-xl bg-black border border-vibe-border flex flex-col gap-2">
                                <Lock size={16} className="text-vibe-neonGreen" />
                                <div>
                                    <p className="text-[10px] text-vibe-textMuted uppercase font-mono">Encryption</p>
                                    <p className="text-xs font-bold text-vibe-text">AES-256 Local</p>
                                </div>
                            </div>
                            <div className="p-3 rounded-xl bg-black border border-vibe-border flex flex-col gap-2">
                                <HardDrive size={16} className="text-vibe-accentSec" />
                                <div>
                                    <p className="text-[10px] text-vibe-textMuted uppercase font-mono">Storage</p>
                                    <p className="text-xs font-bold text-vibe-text">On-Device</p>
                                </div>
                            </div>
                            <div className="p-3 rounded-xl bg-black border border-vibe-border flex flex-col gap-2 col-span-2">
                                <CloudOff size={16} className="text-vibe-textMuted" />
                                <div>
                                    <p className="text-[10px] text-vibe-textMuted uppercase font-mono">Cloud Sync</p>
                                    <p className="text-xs font-bold text-vibe-text">Disabled (Offline Mode)</p>
                                </div>
                            </div>
                        </div>
                        <p className="text-[10px] text-vibe-textMuted mt-4 italic">
                            Your financial data is sandboxed within this device. VibeFlow does not track, sell, or transmit your transaction logs to external servers.
                        </p>
                    </div>
                )}
            </div>
         </div>
      </div>

      {/* Footer */}
      <div className="bg-vibe-panel rounded-[1.5rem] border border-vibe-border/50 p-6 flex flex-col items-center text-center">
        <h3 className="text-[10px] font-black text-vibe-textMuted uppercase mb-2 tracking-widest font-mono">VibeFlow_Core_v2.0</h3>
        <p className="text-[10px] text-vibe-textMuted leading-relaxed mb-6 opacity-60 font-mono">
            BUILD_2024.10.15<br/>
            NEURAL_ENGINE_ACTIVE
        </p>
        <button 
            onClick={onTerminate}
            className="w-full py-3.5 rounded-xl border border-vibe-danger/30 text-vibe-danger font-bold text-sm hover:bg-vibe-danger/10 hover:border-vibe-danger/60 transition-all flex items-center justify-center gap-2 group font-mono uppercase tracking-wide"
        >
            <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
            Terminate_Session
        </button>
      </div>
    </div>
  );
};

export default Settings;
