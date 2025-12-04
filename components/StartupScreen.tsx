
import React, { useEffect, useState } from 'react';
import { Wallet, ShieldCheck, Cpu, Zap, Activity, Radio } from 'lucide-react';

interface StartupScreenProps {
  onComplete: () => void;
  isFirstLaunch: boolean;
}

const StartupScreen: React.FC<StartupScreenProps> = ({ onComplete, isFirstLaunch }) => {
  const [fading, setFading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Timings
    const totalTime = isFirstLaunch ? 4000 : 2000;
    const fadeStart = totalTime - 600;
    const logInterval = isFirstLaunch ? 400 : 150;

    const bootSequence = [
      "INITIALIZING_KERNEL...",
      "LOADING_NEURAL_NET...",
      "MOUNTING_SECURE_VAULT...",
      "VERIFYING_BIO_HASH...",
      "ESTABLISHING_UPLINK...",
      "SYNCING_ASSETS...",
      "OPTIMIZING_VIEWPORT...",
      "VIBE_ENGINE_READY"
    ];

    // Log Logic
    let logIndex = 0;
    const logTimer = setInterval(() => {
        if (logIndex < bootSequence.length) {
            setLogs(prev => [...prev, bootSequence[logIndex]].slice(-4)); // Keep last 4 lines
            logIndex++;
        }
    }, logInterval);

    // Progress Logic (Smoothed)
    const updateInterval = 20;
    const steps = totalTime / updateInterval;
    let currentStep = 0;

    const progressTimer = setInterval(() => {
        currentStep++;
        const percent = Math.min((currentStep / steps) * 100, 100);
        setProgress(percent);
    }, updateInterval);

    // Fade Out Trigger
    const fadeTimer = setTimeout(() => {
        setFading(true);
    }, fadeStart);

    // Completion Trigger
    const completeTimer = setTimeout(() => {
        onComplete();
    }, totalTime);

    return () => {
        clearInterval(logTimer);
        clearInterval(progressTimer);
        clearTimeout(fadeTimer);
        clearTimeout(completeTimer);
    };
  }, [onComplete, isFirstLaunch]);

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-[#000000] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-700 ease-out ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
         {/* Central Glow Orb */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-vibe-accentSec/5 rounded-full blur-[120px] animate-pulse-slow"></div>
         
         {/* Top/Bottom Gradients */}
         <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-vibe-accent/10 to-transparent opacity-30" />
         <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-vibe-neonBlue/10 to-transparent opacity-30" />
      </div>

      {/* Cyber Noise Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 brightness-150 contrast-200 mix-blend-overlay pointer-events-none"></div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-xs">
        
        {/* Logo Section */}
        <div className="mb-12 relative group">
          {/* Outer Rotating Ring */}
          <div className="absolute inset-[-10px] rounded-full border border-vibe-accent/20 border-dashed animate-[spin_10s_linear_infinite]" />
          
          <div className="w-28 h-28 rounded-3xl bg-[#0A0A0A] border border-vibe-border flex items-center justify-center shadow-[0_0_50px_rgba(6,182,212,0.2)] relative overflow-hidden z-10">
             {/* Inner Scanline */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vibe-accentSec/10 to-transparent h-[200%] w-full animate-[float_3s_linear_infinite] opacity-50" />
             
             {/* Icon */}
             <div className="relative">
                <Wallet className="text-vibe-text w-12 h-12" strokeWidth={1.5} />
                <Zap className="absolute -top-2 -right-2 text-vibe-accent w-5 h-5 animate-pulse" fill="currentColor" />
             </div>
          </div>

          {/* Glitch Shadow Effect */}
          <div className="absolute inset-0 bg-vibe-accentSec/20 rounded-3xl blur-md -z-10 animate-pulse"></div>
        </div>
        
        {/* Title */}
        <h1 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-zinc-500 mb-2 font-sans uppercase relative z-20 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]">
          VibeFlow
        </h1>
        <p className="text-[10px] text-vibe-textMuted font-mono uppercase tracking-[0.3em] mb-10 opacity-70">
            Financial Operating System
        </p>

        {/* Segmented Loading Bar */}
        <div className="w-64 h-2 bg-vibe-border/30 rounded-full overflow-hidden mb-6 flex gap-[2px]">
            {[...Array(20)].map((_, i) => {
                const isActive = (progress / 100) * 20 > i;
                return (
                    <div 
                        key={i} 
                        className={`flex-1 rounded-sm transition-all duration-300 ${isActive ? 'bg-vibe-accentSec shadow-[0_0_5px_#22D3EE]' : 'bg-transparent'}`}
                        style={{ opacity: isActive ? 1 : 0.1 }}
                    />
                )
            })}
        </div>

        {/* Boot Logs (Terminal Style) */}
        <div className="h-16 flex flex-col items-center justify-end gap-1 w-full">
            {logs.map((log, i) => (
                <div key={i} className="flex items-center gap-2 animate-in slide-in-from-bottom-2 fade-in duration-300">
                    <span className="text-[8px] text-vibe-accent opacity-50 font-mono">{`>`}</span>
                    <span className={`text-[10px] font-mono uppercase tracking-widest ${i === logs.length - 1 ? 'text-vibe-text font-bold' : 'text-vibe-textMuted opacity-50'}`}>
                        {log}
                    </span>
                </div>
            ))}
        </div>

        {/* Footer Security Badge */}
        <div className="absolute bottom-[-100px] flex items-center gap-2 px-3 py-1.5 rounded-full border border-vibe-border/50 bg-[#111]/50 backdrop-blur-md opacity-50">
            <ShieldCheck size={10} className="text-emerald-500" />
            <span className="text-[9px] font-mono text-vibe-textMuted uppercase tracking-wider">Secure Enclave Active</span>
        </div>

      </div>
    </div>
  );
};

export default StartupScreen;
