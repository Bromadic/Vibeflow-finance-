
import React from 'react';
import { Search, X } from 'lucide-react';

interface GlobalSearchProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const GlobalSearch: React.FC<GlobalSearchProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="px-4 py-3 bg-vibe-bg/80 backdrop-blur-xl border-b border-vibe-border sticky top-0 z-40">
      <div className="relative group max-w-2xl mx-auto">
        <div className={`absolute inset-0 bg-gradient-to-r from-vibe-accentSec/20 to-vibe-accent/20 rounded-xl blur-md transition-opacity duration-300 ${searchTerm ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
        
        <div className="relative bg-[#050505] border border-vibe-border rounded-xl flex items-center shadow-lg transition-colors focus-within:border-vibe-accentSec">
          <Search className="ml-4 text-vibe-textMuted" size={18} />
          <input
            type="text"
            placeholder="Search transactions, merchants, accounts..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-transparent border-none text-vibe-text px-3 py-3 focus:outline-none placeholder-vibe-textMuted/50 font-mono text-sm"
          />
          {searchTerm && (
            <button 
              onClick={() => onSearchChange('')}
              className="p-2 mr-2 text-vibe-textMuted hover:text-vibe-text transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GlobalSearch;
