import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, LogIn, UserCircle, Globe, Trophy, Users, Coins } from 'lucide-react';
import { useHaptics } from '@/hooks/useHaptics';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const { trigger } = useHaptics();
  return (
    <div className="bg-[#FFFDF8] font-sans text-on-surface min-h-screen flex flex-col overflow-x-hidden relative">
      <div className="fixed -top-24 -right-24 w-96 h-96 bg-primary-container/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="fixed top-1/2 -left-32 w-80 h-80 bg-secondary-container/20 rounded-full blur-[80px] pointer-events-none" />
      
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-12 relative z-10">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-xl mb-6 shadow-[0_8px_32px_rgba(0,103,91,0.15)]">
            <LogIn className="w-10 h-10 text-on-primary" />
          </div>
          <h1 className="font-headline font-extrabold text-4xl text-primary tracking-tight mb-2">
            Join the Arena!
          </h1>
          <p className="text-on-surface-variant text-lg">
            The ultimate word-battle experience.
          </p>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card w-full max-w-md p-8 rounded-[2rem] shadow-[0_8px_32px_rgba(46,47,44,0.06)] border border-white/40 flex flex-col gap-5"
        >
          <button 
            onClick={() => {
              trigger('medium');
              onLogin();
            }}
            className="group relative flex items-center justify-center gap-3 w-full h-14 bg-secondary-fixed hover:bg-secondary-dim text-on-secondary font-headline font-bold rounded-xl transition-all active:scale-95 shadow-md"
          >
            <Smartphone className="w-6 h-6" />
            <span>Continue with Mobile Money</span>
            <div className="absolute -top-2 -right-2 bg-tertiary text-on-tertiary text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase">Local Priority</div>
          </button>

          <div className="flex items-center gap-4 my-2">
            <div className="h-px flex-grow bg-on-surface/10" />
            <span className="text-on-surface-variant font-sans text-xs font-bold tracking-widest uppercase">Or</span>
            <div className="h-px flex-grow bg-on-surface/10" />
          </div>

          <button 
            onClick={() => {
              trigger('light');
              onLogin();
            }}
            className="flex items-center justify-center gap-3 w-full h-14 bg-surface-container-lowest hover:bg-surface-bright text-on-surface font-headline font-bold rounded-xl border border-on-surface/10 transition-all active:scale-95 shadow-sm"
          >
            <img className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrRFVs_-q7L6K62LH-9uc9no_5X-oTXaOJx7I-ItCKctFZIVqyEuH-5rTJ4TSLI9cdi7CT71ESnnkRb9zqOhRXrOnNw0iKxmtpypRK5dn6Shh1_jhS6eO9S-HKL9KEUvxMd-ddtPNjUjAXq9N01VQ8NDiYvw5n0CM-uGNe-mE3BVqVW0xESBSSUieX_ptRkS8IgNtCJwwfxgJmKjmPGkwS74hOaKlq8mvoBIRIhPHBSt6X4n5lYoHSk50qajFgihCmOLS8gCWKx-Gv" alt="Google" />
            <span>Sign in with Google</span>
          </button>

          <button 
            onClick={onLogin}
            className="flex items-center justify-center gap-3 w-full h-14 bg-transparent hover:bg-primary/5 text-primary font-headline font-bold rounded-xl border-2 border-primary/20 transition-all active:scale-95"
          >
            <UserCircle className="w-6 h-6" />
            <span>Play as Guest</span>
          </button>

          <p className="text-xs text-on-surface-variant font-medium text-center leading-relaxed px-4">
            By continuing, you agree to the <span className="text-primary underline cursor-pointer">Terms of Service</span> and <span className="text-primary underline cursor-pointer">Privacy Policy</span>.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
          {[
            { icon: Globe, label: 'Global Rank' },
            { icon: Trophy, label: 'Live Tourneys' },
            { icon: Users, label: 'Clan Battles' },
            { icon: Coins, label: 'Daily Rewards' },
          ].map((item, i) => (
            <div key={i} className="bg-surface-container-low p-4 rounded-2xl flex flex-col items-center gap-2 text-center">
              <item.icon className="w-8 h-8 text-primary" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-tighter text-on-surface">{item.label}</span>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-8 text-center relative z-10">
        <span className="text-on-surface-variant font-sans text-[10px] font-bold tracking-[0.2em] uppercase">
          © 2026 KwatWord Gaming Studio
        </span>
      </footer>
    </div>
  );
};
