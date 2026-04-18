import React from 'react';
import { motion } from 'motion/react';
import { Trophy, RefreshCcw, Home, Share2, Star, Coins } from 'lucide-react';

interface ResultsProps {
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export const Results: React.FC<ResultsProps> = ({ onPlayAgain, onGoHome }) => {
  return (
    <main className="flex-grow pt-24 pb-32 px-6 flex flex-col items-center justify-start relative overflow-x-hidden">
      <div className="absolute inset-0 bg-primary-container/20 pointer-events-none" />
      
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-10 z-10"
      >
        <h1 className="font-headline text-5xl font-extrabold tracking-tight text-primary mb-2 italic uppercase">Battle Over</h1>
        <p className="font-sans text-sm uppercase tracking-widest text-on-surface-variant font-bold opacity-60">Stadium: Central Market</p>
      </motion.div>

      <div className="w-full max-w-md space-y-8 z-10">
        <div className="relative flex flex-col items-center">
          <div className="relative mb-[-32px] z-20">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-32 h-32 rounded-full border-4 border-secondary-container shadow-2xl p-1 bg-surface ring-8 ring-primary/5"
            >
              <img className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3Wtc9OhSj0hnO902ENv7T_pXLNOp-BzUkn1PMfbe854CYf_JhgN_JL0Hl8KqmqKpJflnWiFkITtwkc7t9eFSNO0qwKKWOG4Hhgkz9O_y0BlhJ_goRosruamqBfAsQ0c6_X0iJD_clr7mAA-oyvzLMF5k7aCuypk2Xu8k7b4EuhyjzSs0hvARSE0bt-yqhdZhIUFp7OF5f1tlOIURK6zgdX4oPL2ORzyPgcYMGNByQBnTGaMLvkISWOc9RqYTCCQSlAsDOxQrj5stt" alt="Winner" referrerPolicy="no-referrer" />
            </motion.div>
            <div className="absolute -bottom-2 -right-2 bg-secondary-container text-on-secondary-container w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2 border-surface">
              <Star className="w-6 h-6 fill-current" />
            </div>
          </div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full bg-gradient-to-br from-tertiary to-primary p-6 rounded-3xl shadow-xl text-center pt-12 text-on-tertiary"
          >
            <h2 className="font-headline text-3xl font-extrabold mb-1">YOU WIN!</h2>
            <div className="flex items-center justify-center gap-2 text-secondary-container font-black text-xl mb-4">
              <Coins className="w-6 h-6 fill-current" />
              <span>+50 KwatCoins</span>
            </div>
            <div className="flex justify-between px-4 border-t border-white/10 pt-4">
              <div className="text-left">
                <p className="text-white/60 text-[10px] uppercase font-bold">Accuracy</p>
                <p className="text-white text-lg font-bold">94%</p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-[10px] uppercase font-bold">Best Word</p>
                <p className="text-white text-lg font-bold italic">KINETIC</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="w-full max-w-md mt-12 grid grid-cols-2 gap-3 z-10">
        <button 
          onClick={onPlayAgain}
          className="col-span-2 bg-primary text-on-primary font-bold py-5 rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <RefreshCcw className="w-6 h-6" />
          PLAY AGAIN
        </button>
        <button 
          onClick={onGoHome}
          className="bg-white border-2 border-primary text-primary font-bold py-4 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <Home className="w-6 h-6" />
          LOBBY
        </button>
        <button className="bg-white border-2 border-secondary text-secondary font-bold py-4 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
          <Share2 className="w-6 h-6" />
          SHARE
        </button>
      </div>

      <footer className="fixed bottom-0 w-full bg-surface-container-low/90 backdrop-blur-md px-6 py-4 flex items-center justify-between z-50">
        <div className="flex flex-col">
          <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tight opacity-60">Current Streak</span>
          <div className="flex items-center gap-1 font-headline font-extrabold">
            <Star className="w-4 h-4 text-secondary fill-current" />
            <span>12 WINS</span>
          </div>
        </div>
        <div className="h-8 w-[1px] bg-on-surface/10" />
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tight opacity-60">Global Rank</span>
          <span className="font-headline font-extrabold text-on-surface">#1,402</span>
        </div>
      </footer>
    </main>
  );
};
