
import React from 'react';
import { X, Flame, Award, Lock, Share2 } from 'lucide-react';
import { UserGamification } from '../types';
import { BADGES } from '../constants';
import * as Icons from 'lucide-react';

interface RewardsProps {
  isOpen: boolean;
  onClose: () => void;
  gamification: UserGamification;
}

const Rewards: React.FC<RewardsProps> = ({ isOpen, onClose, gamification }) => {
  if (!isOpen) return null;

  const earnedSet = new Set(gamification.earnedBadges);

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="w-full max-w-lg bg-[#000000] rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl border border-vibe-border h-[90vh] flex flex-col relative overflow-hidden">
        
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-vibe-accent/10 to-transparent pointer-events-none" />
        <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-vibe-accent/20 rounded-full blur-[80px]" />
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 z-10">
          <h2 className="text-xl font-bold text-vibe-text uppercase tracking-tight">Achievements</h2>
          <button onClick={onClose} className="p-2 rounded-full bg-black hover:bg-white/10 text-vibe-text transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center pt-2 pb-8 z-10">
            <div className="relative mb-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-fuchsia-600 to-purple-600 flex items-center justify-center shadow-glow animate-pulse-slow">
                    <Flame size={48} className="text-white fill-white" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-black border border-vibe-accent px-3 py-1 rounded-full text-xs font-bold text-vibe-accent shadow-lg font-mono">
                    LVL_{Math.floor(gamification.totalPoints / 1000) + 1}
                </div>
            </div>
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 uppercase tracking-tight">
                {gamification.currentStreak} Day Streak
            </h1>
            <p className="text-vibe-textMuted mt-2 font-medium font-mono text-xs">MAINTAIN_MOMENTUM. NEXT_DROP: {7 - (gamification.currentStreak % 7)} DAYS.</p>
            
            <div className="mt-6 flex items-center gap-2 px-5 py-2 rounded-full bg-[#111] border border-vibe-border">
                <Award className="text-vibe-accent" size={20} />
                <span className="font-bold text-vibe-text font-mono">{gamification.totalPoints.toLocaleString()} PTS</span>
            </div>
        </div>

        {/* Badges Grid */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#050505] rounded-t-[2.5rem] border-t border-vibe-border/50 z-10">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-vibe-text text-lg uppercase">Badges_Unlocked</h3>
                <span className="text-xs text-vibe-textMuted font-mono">{earnedSet.size} / {BADGES.length} ACQUIRED</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {BADGES.map(badge => {
                    const isUnlocked = earnedSet.has(badge.id);
                    // Dynamically get icon
                    const IconComponent = (Icons as any)[badge.icon] || Award;

                    return (
                        <div 
                            key={badge.id} 
                            className={`p-4 rounded-2xl border transition-all relative overflow-hidden group ${
                                isUnlocked 
                                    ? 'bg-black border-vibe-accent/30 streak-bg shadow-glow' 
                                    : 'bg-black border-vibe-border opacity-50'
                            }`}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                    isUnlocked ? 'bg-gradient-to-br from-vibe-accent to-purple-800 text-white shadow-lg' : 'bg-[#111] text-vibe-textMuted'
                                }`}>
                                    {isUnlocked ? <IconComponent size={20} /> : <Lock size={20} />}
                                </div>
                                {isUnlocked && (
                                    <button className="text-vibe-textMuted hover:text-white transition-colors">
                                        <Share2 size={14} />
                                    </button>
                                )}
                            </div>
                            <h4 className={`font-bold text-sm mb-1 uppercase ${isUnlocked ? 'text-vibe-text' : 'text-vibe-textMuted'}`}>
                                {badge.name}
                            </h4>
                            <p className="text-[10px] text-vibe-textMuted leading-tight font-mono">
                                {badge.description}
                            </p>
                            
                            {/* Unlock date or condition */}
                            <div className="mt-3 pt-3 border-t border-white/5">
                                <span className="text-[9px] font-bold uppercase tracking-wider text-vibe-accentSec font-mono">
                                    {isUnlocked ? 'UNLOCKED' : badge.condition}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Rewards;
