
import React, { useState } from 'react';
import { ChevronRight, Mail, BarChart3, Flame, Smartphone, Check, Loader2, ArrowRight, Wallet, Shield, ChevronDown, Zap, PlusCircle, LayoutDashboard, Rocket } from 'lucide-react';
import { CURRENCIES } from '../constants';

interface OnboardingProps {
  onComplete: (currency: string, monthlyBudget: number, smsEnabled: boolean) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0); // 0-2: Slides, 3: Perms, 4: Setup
  const [currency, setCurrency] = useState('USD');
  const [budget, setBudget] = useState('3000');
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);

  const slides = [
    {
      icon: Zap,
      title: "Zero Effort",
      desc: "We parse your SMS streams to auto-log transactions. No manual input required.",
      color: 'text-vibe-accentSec', // Cyan
      bg: 'bg-vibe-accentSec',
      gradient: 'from-cyan-400 to-blue-600',
      shadow: 'shadow-glow-cyan'
    },
    {
      icon: BarChart3,
      title: "Cyber Control",
      desc: "Set hard limits for dining, gear, and subs. We alert you before you crash.",
      color: 'text-vibe-accent', // Pink
      bg: 'bg-vibe-accent',
      gradient: 'from-fuchsia-500 to-purple-600',
      shadow: 'shadow-glow'
    },
    {
      icon: Flame,
      title: "Streak Mode",
      desc: "Gamify your finance. Maintain the streak to unlock rare badges.",
      color: 'text-vibe-neonOrange', // Orange
      bg: 'bg-vibe-neonOrange',
      gradient: 'from-amber-400 to-orange-600',
      shadow: 'shadow-glow-orange'
    }
  ];

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      setStep(3); // Go to Permissions
    }
  };

  const handleSkip = () => {
    setStep(3);
  };

  const handleGrantPermission = () => {
    setIsScanning(true);
    // Simulate SMS scan
    setTimeout(() => {
      setSmsEnabled(true);
      setIsScanning(false);
      setStep(4); // Go to Setup
    }, 2000);
  };

  const handleManualEntry = () => {
    setSmsEnabled(false);
    setStep(4);
  };

  const handleLaunch = () => {
    setIsLaunching(true);
    setTimeout(() => {
        onComplete(currency, parseInt(budget), smsEnabled);
    }, 1200);
  };

  // Render Slides
  if (step < 3) {
    const slide = slides[step];
    const SlideIcon = slide.icon;
    
    return (
      <div className="fixed inset-0 bg-[#09090b] text-[#E4E4E7] flex flex-col z-50 overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
        {/* Dynamic Background Glow */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[100px] opacity-10 transition-colors duration-700 bg-gradient-to-r ${slide.gradient}`} />

        {/* Skip Button */}
        <div className="p-8 flex justify-end z-10">
          <button onClick={handleSkip} className="text-xs font-mono font-bold text-vibe-textMuted hover:text-white transition-colors uppercase tracking-wider">
            Skip_Intro
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in slide-in-from-right-8 duration-500 key={step} z-10">
          <div className={`w-28 h-28 rounded-3xl bg-zinc-900 border border-white/5 flex items-center justify-center mb-10 ${slide.shadow} relative group ring-1 ring-white/10`}>
            <SlideIcon size={48} className={`${slide.color} group-hover:scale-110 transition-transform duration-500 drop-shadow-md`} />
            <div className={`absolute -z-10 inset-0 ${slide.bg}/5 blur-2xl rounded-full`} />
          </div>
          
          <h2 className="text-4xl font-black mb-6 leading-tight uppercase tracking-tight text-white">{slide.title}</h2>
          <p className="text-vibe-textMuted text-lg leading-relaxed max-w-xs font-medium">
            {slide.desc}
          </p>
        </div>

        {/* Footer */}
        <div className="p-8 pb-12 w-full flex flex-col items-center gap-8 z-10">
          {/* Indicators */}
          <div className="flex gap-3">
            {[0, 1, 2].map(i => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === step ? `w-12 bg-gradient-to-r ${slides[i].gradient}` : 'w-2 bg-zinc-800'
                }`} 
              />
            ))}
          </div>

          <button 
            onClick={handleNext}
            className={`w-full max-w-[280px] h-16 bg-gradient-to-r ${slide.gradient} hover:brightness-110 rounded-2xl font-bold text-black flex items-center justify-center gap-3 transition-all active:scale-95 uppercase tracking-widest text-sm shadow-lg border-2 border-transparent`}
          >
            {step === 2 ? 'Initialize' : 'Next'}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  // Render Permissions
  if (step === 3) {
    return (
      <div className="fixed inset-0 bg-[#09090b] text-[#E4E4E7] flex flex-col p-8 z-50">
        <div className="flex-1 flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-8 duration-500">
          <div className="w-24 h-24 rounded-full bg-zinc-900 border border-vibe-neonBlue/50 flex items-center justify-center mb-8 relative shadow-glow-cyan">
            <Smartphone size={40} className="text-vibe-neonBlue" />
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-vibe-neonBlue rounded-full flex items-center justify-center border-4 border-black">
                <Check size={14} className="text-white" />
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-4 uppercase tracking-wider font-mono text-white">Access_Request</h2>
          <p className="text-vibe-textMuted leading-relaxed mb-10 max-w-xs mx-auto">
            To enable auto-scanning, we require READ_SMS permission. Data is processed locally on-device.
          </p>

          <div className="w-full space-y-4 max-w-sm">
             {isScanning ? (
                 <div className="w-full h-16 rounded-2xl bg-zinc-900 border border-vibe-neonBlue flex items-center justify-center gap-3 text-vibe-neonBlue shadow-glow-cyan font-mono">
                    <Loader2 className="animate-spin" size={20} />
                    <span className="font-bold text-sm">SCANNING_LOGS...</span>
                 </div>
             ) : (
                <>
                    <button 
                        onClick={handleGrantPermission}
                        className="w-full h-16 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl font-bold text-lg hover:brightness-110 transition-all shadow-lg uppercase tracking-wide flex items-center justify-center gap-2"
                    >
                        Grant Access
                    </button>
                    <button 
                        onClick={handleManualEntry}
                        className="w-full h-14 bg-transparent text-vibe-textMuted font-mono text-xs hover:text-white transition-colors uppercase border border-transparent hover:border-zinc-800 rounded-2xl"
                    >
                        Deny_Manual_Mode
                    </button>
                </>
             )}
          </div>
          
          <div className="mt-12 flex items-center gap-2 text-[10px] text-vibe-textMuted font-mono uppercase bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800">
            <Shield size={12} className="text-vibe-neonGreen" />
            <span>Encrypted & Local</span>
          </div>
        </div>
      </div>
    );
  }

  // Render Setup
  if (step === 4) {
    const selectedSymbol = CURRENCIES.find(c => c.code === currency)?.symbol;

    return (
      <div className="fixed inset-0 bg-[#09090b] text-[#E4E4E7] flex flex-col p-8 z-50">
        <div className="flex-1 flex flex-col justify-center animate-in zoom-in-95 duration-500 max-w-md mx-auto w-full">
           <h2 className="text-4xl font-black mb-2 uppercase text-vibe-neonGreen">Config</h2>
           <p className="text-vibe-textMuted mb-10 font-mono text-xs">SET_PARAMETERS</p>

           <div className="space-y-8">
              {/* Currency */}
              <div>
                <label className="block text-xs font-bold text-vibe-textMuted uppercase mb-3 tracking-wider font-mono">Base_Currency</label>
                
                {/* Quick Select Grid */}
                <div className="grid grid-cols-3 gap-3 mb-3">
                    {['USD', 'EUR', 'GBP'].map(code => (
                        <button 
                            key={code}
                            onClick={() => setCurrency(code)}
                            className={`py-4 rounded-xl border font-bold transition-all font-mono ${
                                currency === code 
                                    ? 'bg-vibe-neonGreen border-vibe-neonGreen text-black shadow-glow-green' 
                                    : 'bg-zinc-900 border-zinc-800 text-vibe-textMuted hover:border-vibe-neonGreen/50'
                            }`}
                        >
                            {code}
                        </button>
                    ))}
                </div>

                {/* Dropdown for others */}
                <div className="relative group">
                    <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className={`w-full bg-zinc-900 border rounded-xl pl-4 pr-10 py-4 appearance-none focus:outline-none transition-all cursor-pointer font-medium font-mono text-sm ${
                            !['USD', 'EUR', 'GBP'].includes(currency)
                                ? 'border-vibe-neonGreen text-white shadow-glow-green'
                                : 'border-zinc-800 text-vibe-textMuted group-hover:border-vibe-neonGreen/50'
                        }`}
                    >
                        {CURRENCIES.map(c => (
                            <option key={c.code} value={c.code} className="bg-black text-white">
                                {c.name} ({c.code} - {c.symbol})
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-vibe-textMuted pointer-events-none" size={16} />
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-xs font-bold text-vibe-textMuted uppercase mb-3 tracking-wider font-mono">Monthly_Limit</label>
                <div className="relative group">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-vibe-neonGreen font-bold text-2xl transition-colors font-mono">
                        {selectedSymbol}
                    </div>
                    <input 
                        type="number" 
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-6 pl-14 pr-4 text-3xl font-bold text-white focus:outline-none focus:border-vibe-neonGreen focus:shadow-glow-green transition-all placeholder-zinc-700 font-mono"
                        placeholder="0"
                    />
                </div>
                <p className="text-[10px] text-vibe-textMuted mt-3 pl-1 font-mono uppercase">System alerts at 80% usage.</p>
              </div>
           </div>
        </div>
        
        <div className="w-full space-y-3">
             <button 
                onClick={handleLaunch}
                disabled={isLaunching}
                className="w-full h-16 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-2xl font-bold text-black text-lg shadow-glow-green flex items-center justify-center gap-3 transition-all active:scale-95 group hover:brightness-110 uppercase tracking-widest border border-white/10"
            >
                {isLaunching ? <Loader2 className="animate-spin" /> : (
                    <>
                        <Rocket className="group-hover:scale-110 transition-transform mb-1" />
                        Initialize Workspace
                    </>
                )}
            </button>
        </div>
      </div>
    );
  }

  return null;
};

export default Onboarding;
