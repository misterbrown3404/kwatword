import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Send, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GameProps {
  onEndGame: (win: boolean) => void;
  onCancel: () => void;
}

export const Game: React.FC<GameProps> = ({ onEndGame, onCancel }) => {
  const [matchmaking, setMatchmaking] = useState(true);
  const [timeLeft, setTimeLeft] = useState(45);
  const [currentWord, setCurrentWord] = useState('');
  const [foundWords, setFoundWords] = useState([
    { word: 'NDOUMA', score: 120 },
    { word: 'BOCK', score: 80 },
    { word: 'TARA', score: 40 }
  ]);

  useEffect(() => {
    if (matchmaking) {
      const timer = setTimeout(() => setMatchmaking(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [matchmaking]);

  useEffect(() => {
    if (!matchmaking && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      onEndGame(true);
    }
  }, [matchmaking, timeLeft, onEndGame]);

  const letters = "MBKOLEATWRDIXPLASGAMYOTNUHJKWATLOPZUVBRQASDFGHJ".split("");

  if (matchmaking) {
    return (
      <div className="fixed inset-0 z-[100] bg-on-surface/40 backdrop-blur-md flex flex-col items-center justify-center p-8">
        <div className="relative mb-12">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full border-4 border-secondary-container" 
          />
          <div className="w-48 h-48 rounded-full border-[6px] border-surface-container-low flex items-center justify-center relative overflow-hidden">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-[6px] border-secondary-fixed border-t-transparent border-l-transparent rounded-full" 
            />
            <div className="w-32 h-32 rounded-full border-4 border-primary p-1 bg-surface shadow-xl">
              <img 
                className="w-full h-full rounded-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwx90Hapk_dQgySarEsRiB41QpDawrCjFclQMKvp4nx8ZMMeHr6x6OW6HVMhtmTE0lALmYxsM0eljYYoQLNjpoIcQesCDCEqmp0y9NsomMa1pDfG49BlErDRZcnqHoIDjL7gilU-FJDFwIXF2jxbJeqlhUC7NRh_ujCp53KzU8mpkLZilTEGoCDDhifxD4NMBDhluaD7rtmPC3hp4MjX9OeKw_LWNyxxoWarEgtg_xRF0pL_ntjgiK5h3DNv1dHPkSgG6iRvb5Fgln" 
                alt="Opponent"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
        <div className="text-center space-y-2 mb-16">
          <h2 className="font-headline font-bold text-2xl text-white tracking-tight">Finding your challenger...</h2>
          <p className="text-surface opacity-60 text-sm">Searching for someone at your skill level</p>
        </div>
        <button 
          onClick={onCancel}
          className="font-headline font-bold text-white hover:text-secondary-fixed transition-colors flex items-center gap-2 group"
        >
          <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          Cancel
        </button>
      </div>
    );
  }

  return (
    <main className="flex-1 mt-16 px-4 pb-24 max-w-2xl mx-auto w-full flex flex-col">
      {/* Battle Header */}
      <section className="py-6 grid grid-cols-3 items-center gap-4">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-surface-container-high p-1 shadow-sm ring-2 ring-primary overflow-hidden">
              <img className="w-full h-full object-cover rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5mB62W87oFDzNCHKJJANsqQSsMwFuO52zE6OB8pTVufpq2BIx6AjH_fi0ff0UPT2oLIzC9tVPhJC9lg5D4_FnrzbFCGqYcAGjpBBDyBysgqW4dIzpj08mPebVbzIg7bJ2xmGVxVuu52Evk2Q--6cDUj_9dcj8nr9TSlY7mQAACtUC_mK_b3zEqIdLO3njgTVy23cRcLfalIjrP5JddAO5VOuMj-uYs3UjiPxf8ScjyHHU1kugNL1s0iUVY994uGIgEAKrjekWWisT" alt="Me" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-2 translate-x-[25%] bg-primary text-on-primary px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider">You</div>
          </div>
          <div className="mt-4 text-center">
            <p className="font-headline font-bold text-2xl text-primary">1,240</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle className="text-surface-container-low" cx="40" cy="40" fill="transparent" r="36" stroke="currentColor" strokeWidth="4" />
              <circle 
                className="text-secondary" 
                cx="40" cy="40" fill="transparent" r="36" stroke="currentColor" strokeWidth="4" 
                strokeDasharray="226" 
                strokeDashoffset={226 - (226 * timeLeft) / 45} 
              />
            </svg>
            <span className={cn("font-headline font-extrabold text-3xl", timeLeft < 10 ? "text-error" : "text-on-surface")}>
              {timeLeft}
            </span>
          </div>
          <p className="mt-2 text-[10px] font-bold text-secondary uppercase">Seconds Left</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-surface-container-high p-1 shadow-sm ring-2 ring-error overflow-hidden">
              <img className="w-full h-full object-cover rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMFw4Qg0lCACMlMgJSmrbt9MYmqKQMH84DMKh5dLhNCYt36aWl68Nx36nxvnhJqO3HSIgjjWXda0jqqq10IelCfhh-SUK47z4zLpYNo_haRe-oStA_9shByOU91vqlEjpnqbhvEFwo5ADDiVxTMphlhz5TSOUbWNzbqEC_Op0u5XewqCyI6QF6zOvEdg3zTfNt43OIt-XHhhm3GCNt0p_mnt1Y8-WEV_prs1x2cYej4qX45Hh1ml3gXgmOwoJQIkTdTlkmm5dY94fn" alt="Opponent" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-2 translate-x-[25%] bg-error text-on-error px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider">Opponent</div>
          </div>
          <div className="mt-4 text-center">
            <p className="font-headline font-bold text-2xl text-on-surface">980</p>
          </div>
        </div>
      </section>

      {/* Letter Grid */}
      <section className="flex-1 flex flex-col justify-center py-4">
        <div className="relative p-3 bg-surface-container-low rounded-[2rem] shadow-inner grid grid-cols-7 gap-2">
          {letters.map((char, i) => (
            <motion.button
              whileTap={{ scale: 0.9 }}
              key={i}
              onClick={() => setCurrentWord(prev => prev + char)}
              className={cn(
                "aspect-square rounded-xl flex items-center justify-center font-headline font-bold text-lg shadow-sm transition-all",
                ["K", "W", "A", "T"].includes(char) && i < 28
                  ? "bg-primary text-on-primary shadow-lg ring-2 ring-primary-container z-20"
                  : "bg-white hover:bg-surface-container"
              )}
            >
              {char}
            </motion.button>
          ))}
        </div>
      </section>

      <div className="mb-6 py-3 px-6 bg-white rounded-full self-center flex items-center gap-3 border border-primary/10 shadow-sm min-w-[120px] justify-center">
        <span className="text-primary font-headline font-black text-2xl tracking-widest uppercase">
          {currentWord || "..."}
        </span>
        <div className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
      </div>

      <section className="flex flex-col gap-3">
        <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Words Found ({foundWords.length})</h3>
        <div className="flex flex-wrap gap-2">
          {foundWords.map((item, i) => (
            <div key={i} className="px-3 py-1.5 bg-primary-container text-on-primary-container rounded-full text-xs font-bold shadow-sm">
              {item.word} +{item.score}
            </div>
          ))}
        </div>
      </section>

      {/* Floating Chat */}
      <div className="fixed right-6 bottom-32 flex flex-col items-end gap-3 z-40">
        <div className="glass-card p-2 rounded-2xl shadow-xl flex flex-col gap-1 border border-primary/10">
          <button className="px-4 py-2 hover:bg-primary-container rounded-xl text-[10px] font-bold text-on-surface transition-colors">Tu ne connais rien!</button>
          <button className="px-4 py-2 hover:bg-primary-container rounded-xl text-[10px] font-bold text-on-surface transition-colors">On est là!</button>
          <button className="px-4 py-2 hover:bg-primary-container rounded-xl text-[10px] font-bold text-on-surface transition-colors">Wandaful!</button>
        </div>
        <button className="w-14 h-14 bg-secondary-fixed text-on-secondary-fixed rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform">
          <MessageCircle className="w-6 h-6 fill-current" />
        </button>
      </div>
    </main>
  );
};
