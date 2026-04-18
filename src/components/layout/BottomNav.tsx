import React from 'react';
import { Home, ShoppingBag, Trophy, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Screen } from '@/types';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const tabs: { id: Screen; icon: any; label: string }[] = [
    { id: 'lobby', icon: Home, label: 'Home' },
    { id: 'shop', icon: ShoppingBag, label: 'Shop' },
    { id: 'leaderboard', icon: Trophy, label: 'Ranks' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-surface/80 backdrop-blur-2xl rounded-t-3xl shadow-[0_-4px_24px_rgba(46,47,44,0.04)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeScreen === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={cn(
              "flex flex-col items-center justify-center p-3 rounded-2xl transition-all active:scale-90",
              isActive 
                ? "bg-secondary-container text-on-secondary-container shadow-md" 
                : "text-on-surface/50 hover:bg-primary/10"
            )}
          >
            <Icon className={cn("w-6 h-6", isActive && "fill-current")} />
            <span className="font-sans font-medium text-[10px] mt-1">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
