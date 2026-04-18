import React from 'react';
import { Trophy, TrendingUp, Star, Flame, Zap, Award, Medal, ChevronRight } from 'lucide-react';

export const Profile: React.FC = () => {
  return (
    <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto space-y-8">
      <section className="relative flex flex-col items-center">
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-dashed border-secondary-container animate-[spin_20s_linear_infinite] opacity-30" />
          <div className="w-36 h-36 rounded-full bg-surface-container-highest p-1 shadow-xl">
            <img className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOgCx74XkxLfEfXhV3OdedlHvcmaszwAO5wP7qDCFhiVIMgZRSN9SVwBELqrIBK4wM8sKu7ADq3AbP0OkXsJ3vsMRwzI3WcbVLjmB5WTL2FXiN0enOK0o2ybmlpsiwLFh10e2tkOjN164GjgtLyv9CnPe7GELXfQwyQO5DlCMflcAYaN7WdcDhnk4H3JSt5DuhTu-HrUeUWvlP17fmAZH9RxVuyP9Ux8rHn8BVdgUsEEC6BizCiE5uW1zmcoTBGfhxrbTwKci8MPaU" alt="Me" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-primary to-primary-fixed text-on-primary px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
            <Zap className="w-3 h-3 fill-current" />
            <span className="text-[10px] font-bold tracking-widest uppercase font-headline">Level 12</span>
          </div>
        </div>
        <h1 className="text-3xl font-extrabold text-on-surface tracking-tight mb-1">Player Profile</h1>
        <p className="text-primary font-bold tracking-widest text-sm font-headline bg-primary-container/30 px-4 py-1 rounded-full uppercase">Word Ninja</p>
      </section>

      <section className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-low p-6 rounded-3xl flex flex-col justify-between aspect-square">
          <Trophy className="w-10 h-10 text-primary" />
          <div>
            <p className="text-4xl font-extrabold text-on-surface">124</p>
            <p className="text-xs font-bold text-on-surface-variant uppercase">Total Wins</p>
          </div>
        </div>
        <div className="bg-primary p-6 rounded-3xl flex flex-col justify-between aspect-square text-on-primary shadow-lg shadow-primary/20">
          <div className="flex justify-between items-start">
            <TrendingUp className="w-10 h-10" />
            <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded-full">+4%</span>
          </div>
          <div>
            <p className="text-4xl font-extrabold">68%</p>
            <p className="text-xs font-bold opacity-80 uppercase">Win Rate</p>
          </div>
        </div>
        <div className="bg-secondary-container p-6 rounded-3xl flex flex-col justify-between aspect-square">
          <Star className="w-10 h-10 text-on-secondary-container fill-current" />
          <div>
            <p className="text-2xl font-black text-on-secondary-container leading-none uppercase mb-1 italic">LEXICON</p>
            <p className="text-xs font-bold text-on-secondary-container/70 uppercase">Best Word</p>
          </div>
        </div>
        <div className="bg-surface-container-highest p-6 rounded-3xl flex flex-col justify-between aspect-square">
          <Flame className="w-10 h-10 text-error fill-current" />
          <div>
            <p className="text-4xl font-extrabold text-on-surface">07</p>
            <p className="text-xs font-bold text-on-surface-variant uppercase">Streak</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold px-1">Mastery Badges</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center opacity-40 grayscale">
            <Award className="w-10 h-10" />
          </div>
          <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-secondary-container to-secondary-fixed flex items-center justify-center shadow-lg shadow-secondary/20">
            <Zap className="w-10 h-10 text-on-secondary fill-current" />
          </div>
          <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-container to-primary-fixed flex items-center justify-center shadow-lg shadow-primary/20">
            <Medal className="w-10 h-10 text-on-primary fill-current" />
          </div>
          <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center opacity-40 grayscale">
            <Star className="w-10 h-10" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-xl font-bold">Recent Matches</h2>
          <button className="text-primary text-sm font-bold flex items-center gap-1">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {[
            { name: 'Kwame_99', win: true, xp: 25, score: 1420, color: 'text-tertiary', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1KRCoWxY0arGJL3mZg8Ob4405kv58gHFN0SoROl8qn55HxJ5pBZQoPQypktJlecAdpSr46_89sC_WLX7i9Fd8N5FDg6jUmuoDiyYnmliMPh9L6XNQgUKkgN44Ygiaf5sODGl8X04meyRRdwN6TLUCApKASlraSoCHZEVxt93AtjyOGDQ4jfQm4udz0ND-wtwltivhuSvELcXyaH2njeRoLUXsLFsdcMfiQzkCp2R_-eL8dws1jm3Giz5bVHQcKesswtGAPKrMPlDA' },
            { name: 'Lexi_Queen', win: false, xp: -12, score: 1080, color: 'text-error', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwJzUX9D3TPX082G3hlX9zqoN4IoxJKDC007WgGKBczB62X1UNo0P-qQObXmtzc_o0IlM-VfUY5Rk1n79wehdQvXkTaU8_tLBEZ_RLZ2LQfKLsmaxVVZNyRJo-rxa9D328O30ZehAA4GAa5D1ZoVWqQjLL2f1CWpqvwm99KdQeKciprk8E6uwSVBgPho_wk_foRChB4_AZJ6PX8xAozgPwunIxpKY6eKXmV2y7P8YeHKJ6I2QRPGd9cNQp-vSUGJl_8PgWt8UFkOtk' }
          ].map((match, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl flex items-center justify-between border-l-4 border-primary">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-container overflow-hidden">
                  <img className="w-full h-full object-cover" src={match.img} alt={match.name} referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold text-on-surface">{match.name}</p>
                  <p className={`text-[10px] font-bold ${match.win ? 'text-primary' : 'text-error'} uppercase tracking-widest`}>
                    {match.win ? 'Won' : 'Lost'} • {match.win ? '+' : ''}{match.xp} XP
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-black text-on-surface">{match.score.toLocaleString()}</p>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase opacity-40">Final Score</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
