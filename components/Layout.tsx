
import React from 'react';
import { LayoutDashboard, List, Plus, PieChart, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onAddClick: () => void;
  header?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, onAddClick, header }) => {
  const tabs = [
    { 
      id: 'overview', 
      icon: LayoutDashboard, 
      label: 'Overview', 
      colorClass: 'text-sky-400', 
      bgClass: 'bg-sky-500/10' 
    },
    { 
      id: 'transactions', 
      icon: List, 
      label: 'Activity', 
      colorClass: 'text-teal-400', 
      bgClass: 'bg-teal-500/10' 
    },
    { id: 'add', icon: Plus, label: '', isAction: true },
    { 
      id: 'insights', 
      icon: PieChart, 
      label: 'Insights', 
      colorClass: 'text-vibe-text', 
      bgClass: 'bg-vibe-text/10' 
    },
    { 
      id: 'settings', 
      icon: Settings, 
      label: 'Settings', 
      colorClass: 'text-rose-400', 
      bgClass: 'bg-rose-500/10' 
    },
  ];

  const handleTabClick = (id: string) => {
      // Haptic Feedback
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate(5);
      }
      onTabChange(id);
  };

  return (
    <div className="flex flex-col h-screen bg-vibe-bg text-vibe-text font-sans overflow-hidden relative transition-colors duration-500">
      
      {/* Global Page Border Streaks */}
      <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
          {/* Top Border Gradient */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 animate-pulse"></div>
          {/* Bottom Border Gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent opacity-50 animate-pulse"></div>
          {/* Left Border Gradient */}
          <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-emerald-500 to-transparent opacity-30"></div>
          {/* Right Border Gradient */}
          <div className="absolute top-0 bottom-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-purple-500 to-transparent opacity-30"></div>
          
          {/* Corner Glows */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/10 blur-[80px]"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-fuchsia-500/10 blur-[80px]"></div>
      </div>

      <div className="flex flex-col h-full overflow-hidden relative z-10">
        {header}
        <main className="flex-1 overflow-y-auto overflow-x-hidden pb-24 relative scroll-smooth">
            {children}
        </main>
      </div>

      {/* Glassmorphism Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-vibe-bg/90 backdrop-blur-xl border-t border-vibe-border z-50 pb-safe transition-colors duration-500">
        <div className="flex justify-around items-end h-20 px-2 pb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            if (tab.isAction) {
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                      if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(10);
                      onAddClick();
                  }}
                  className="mb-8 bg-gradient-to-tr from-blue-600 to-violet-600 text-white p-4 rounded-full shadow-lg transform transition-all duration-300 hover:scale-110 border-[3px] border-vibe-bg relative group z-10 active:scale-95"
                >
                  <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Icon size={28} strokeWidth={2.5} className="relative z-10" />
                </button>
              );
            }

            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-300 group ${
                  isActive ? tab.colorClass : 'text-vibe-textMuted hover:text-vibe-text'
                }`}
              >
                <div className={`p-2 rounded-2xl transition-all duration-500 ease-out ${
                    isActive 
                        ? `${tab.bgClass} -translate-y-2` 
                        : 'group-hover:bg-vibe-text/5'
                }`}>
                  <Icon size={24} strokeWidth={isActive ? 2.5 : 2} className="transition-transform duration-300" />
                </div>
                <span className={`text-[10px] font-bold mt-1 font-mono uppercase tracking-widest transition-all duration-300 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                    {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Layout;
