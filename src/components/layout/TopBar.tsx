import React from 'react';
import { Settings, Coins } from 'lucide-react';
import type { Screen } from '@/types';

interface TopBarProps {
  coins: number;
  onSettingsClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ coins, onSettingsClick }) => {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface/70 backdrop-blur-xl shadow-[0_8px_32px_rgba(46,47,44,0.06)]">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden border-2 border-primary">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWQAwOoHYDoQtR6dUtBTospN6YBRm7fFjdlbY46NJoAv3fCisdQd-rb3njYkxPD4tGDfrcOdeZgMJYVDBTp2YBS3B2fqcBVvklc5_17XAYxyuOWPUYZyIOG5KIwuXN4Fm2aOvAfBJ0tboy-hDfNiSm6LmvpUm8RkrXU8CnF72TaPbrqS463XVZN3_yoskQ7n4WJgObnuRx5i4470lJoxXZBrA_TZJRElUsXIacwhjvismqgwBd9QveDDV0P_aSl_hbAUtOf-3ZexT8" 
            referrerPolicy="no-referrer"
            alt="Profile"
          />
        </div>
        <span className="text-xl font-black text-primary font-headline tracking-tight">KwatWord</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-surface-container-low px-3 py-1.5 rounded-full">
          <Coins className="w-4 h-4 text-secondary fill-current" />
          <span className="text-sm font-bold font-headline">{coins.toLocaleString()}</span>
        </div>
        <button 
          onClick={onSettingsClick}
          className="text-primary hover:opacity-80 transition-opacity"
        >
          <Settings className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};
