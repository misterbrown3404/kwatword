import React from 'react';
import { motion } from 'motion/react';
import { Swords, Brain, Trophy, Zap, Calendar, Star, ChevronRight, Users } from 'lucide-react';
import { useHaptics } from '@/hooks/useHaptics';
import type { PlayerStats } from '@/types';

interface LobbyProps {
  stats: PlayerStats;
  onStartGame: () => void;
}

export const Lobby: React.FC<LobbyProps> = ({ stats, onStartGame }) => {
  const { trigger } = useHaptics();

  return (
    <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto space-y-8">
      {/* Profile/Battle Card */}
      <section className="space-y-6">
        <div className="relative group cursor-pointer" onClick={() => {
          trigger('heavy');
          onStartGame();
        }}>
          <div className="absolute -inset-0.5 kinetic-gradient rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000" />
          <div className="relative bg-surface-container-lowest p-6 rounded-3xl space-y-6 shadow-xl">
            <div className="flex items-end justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Player</span>
                <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Amara_Kwat</h2>
              </div>
              <div className="text-right">
                <span className="block text-2xl font-black text-secondary">Level 24</span>
                <div className="w-24 h-2 bg-surface-container-low rounded-full overflow-hidden mt-1">
                  <div className="bg-secondary h-full w-[70%]" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3">
              <div className="col-span-3 bg-surface-container-low p-4 rounded-xl flex flex-col justify-center">
                <span className="text-on-surface-variant text-[10px] font-bold uppercase mb-1">Total Games</span>
                <span className="text-2xl font-bold font-headline">482</span>
              </div>
              <div className="col-span-3 bg-primary-container/30 p-4 rounded-xl flex flex-col justify-center border border-primary/10">
                <span className="text-primary-dim text-[10px] font-bold uppercase mb-1">Win Ratio</span>
                <span className="text-2xl font-bold font-headline">68%</span>
              </div>
            </div>

            <div className="bg-primary rounded-2xl p-6 flex items-center justify-between text-on-primary">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Swords className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">1v1 Quick Battle</h3>
                  <p className="text-sm opacity-80">Online: 85 Players</p>
                </div>
              </div>
              <Zap className="w-8 h-8 text-secondary fill-current" />
            </div>
          </div>
        </div>
      </section>

      {/* Mode Selection */}
      <section className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Brain className="w-6 h-6 text-primary" />
          Training Zone
        </h3>
        <div className="bg-white border-2 border-primary/10 rounded-3xl p-6 flex items-center justify-between group hover:border-primary/40 transition-all cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-surface-container-low rounded-2xl flex items-center justify-center">
              <Star className="w-8 h-8 text-primary fill-current" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Practice Mode</h3>
              <p className="text-on-surface-variant text-sm">Sharpen your vocabulary solo</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 text-on-surface/20" />
        </div>
      </section>

      {/* Leaderboard Teaser */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Trophy className="w-6 h-6 text-secondary" />
            Daily Top
          </h3>
          <button className="text-primary font-bold text-sm">View All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {[
            { name: 'Ebolowa_King', score: 2840, flag: '🇨🇲', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG1ZWh9cErW-y2RWq4TVELS4K0_PhNjj8eKAJR79gsWjUdaMrmTdffWGiYulqE9XPCuB7YY_6mYuOGscDAyycMSFW1Epuwd__F5h7udRd0wp_knBXSxCZHUIbraWjiK6qQ344iWQfJRW-H845Ciwux0eV5FhwnT5JzCK01mWQPmgbLiJB5W4ypUgKt1sj8kMegJEdW9D3v7d_6JZ_zdWP-GfPJdy03p6FgJE_coPc7RsaL_l8RzkVoxnJ9-MZlADAGbQt_qAgxa5xi' },
            { name: 'Lagos_Wordy', score: 2610, flag: '🇳🇬', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpVdMHLrQOEM1lofT-3Hc54NnPXg8_iuQf6VwUtfHawg2xPG5meFTOQS3qqEeacQvNR5XcQjPVnWIAA_vy2zYNglqNczierCauK82Q7r2CyeG5E6qKSDPzAXoeEGnvfP2BIB_Uf0ZWtjAiEZ2lYHttp60n61vAXXq5flA5TmYQihllFOiLuZOBJq7NzjcYy__U8fdwss0NKN9DTR8_A6PoaY0ldWjgF1mSM0ii5nGwSmdJsB5YXI02wmvVPIXSowUyf6VTwsxZVgOA' }
          ].map((user, i) => (
            <div key={i} className="flex-shrink-0 w-64 bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4 border border-surface-container">
              <div className="relative">
                <img className="w-12 h-12 rounded-full" src={user.img} alt={user.name} referrerPolicy="no-referrer" />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center text-[10px] shadow-sm">{user.flag}</div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-on-surface truncate">{user.name}</p>
                <p className="text-xs text-on-surface-variant">{user.score} Points</p>
              </div>
              <span className="text-secondary font-black italic">#{i + 1}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Challenges */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-tertiary-container/30 p-5 rounded-3xl space-y-3">
          <Calendar className="w-6 h-6 text-tertiary" />
          <div>
            <h4 className="font-bold">Daily Goal</h4>
            <p className="text-xs opacity-80">Play 3 Battles</p>
          </div>
          <div className="w-full bg-tertiary-container/50 h-1.5 rounded-full">
            <div className="w-2/3 bg-tertiary h-full rounded-full" />
          </div>
        </div>
        <div className="bg-secondary-container/20 p-5 rounded-3xl space-y-3">
          <Zap className="w-6 h-6 text-secondary" />
          <div>
            <h4 className="font-bold">Win Streak</h4>
            <p className="text-xs opacity-80">4 Wins in a row</p>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4].map(i => <div key={i} className="w-3 h-3 bg-secondary rounded-full" />)}
            <div className="w-3 h-3 bg-secondary-container/50 rounded-full border border-secondary/20" />
          </div>
        </div>
      </section>
    </main>
  );
};
