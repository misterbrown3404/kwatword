import React from 'react';
import { motion } from 'motion/react';
import { Globe, MessageSquare } from 'lucide-react';

export const Splash: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#00675b] to-[#91eedc] overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAq3xfqgf1KGZUWgZJ8PH8SiG1DFrsJQAYyJtK-AIWnjZDxsa0SQAlris9OnH-hd08mMwkDC1pqqHmA_pJFW2SHhtPJHHMMC9JLnTGN3fzI9F4UO8WOhzdqMdyXTebdOfbY-5sK6Tylzvqj4-XWDHCjHjR7pmAjof28BV-OjnHM3mUumz1x8WndXUIIkPZkVdoTCm1x-oGoClXwbhvI_YHEPjk5jgDTc0OnAOm0tui_jW0tNOLLdZ6kMueaESwB8E-8Y1V5koxSNMlJ')" }}
      />
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center gap-8 px-6"
      >
        <div className="relative w-40 h-40 flex items-center justify-center">
          <div className="absolute inset-0 bg-white/20 backdrop-blur-xl rounded-[2.5rem] rotate-45 transform" />
          <div className="relative flex items-center justify-center text-white">
            <Globe className="w-24 h-24" />
            <div className="absolute -top-2 -right-2 bg-secondary-container rounded-full p-3 shadow-lg">
              <MessageSquare className="w-6 h-6 text-on-secondary-container fill-current" />
            </div>
          </div>
        </div>

        <div className="text-center">
          <h1 className="font-headline font-bold text-[36px] leading-tight text-white tracking-wide mb-2">
            KwatWord
          </h1>
          <p className="font-headline font-normal text-[16px] text-white/80 tracking-[0.2em] uppercase">
            Play. Learn. Shine.
          </p>
        </div>
      </motion.div>

      <div className="absolute bottom-20 flex flex-col items-center gap-4">
        <div className="relative h-12 w-12 flex items-center justify-center">
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute w-full h-full rounded-full bg-secondary-fixed" 
          />
          <motion.div 
            animate={{ scale: [0.8, 1, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            className="w-4 h-4 rounded-full bg-secondary-fixed shadow-[0_0_15px_rgba(255,202,82,0.6)]" 
          />
        </div>
        <span className="font-sans text-xs font-bold text-white/60 tracking-widest uppercase">Initializing Battle</span>
      </div>
    </div>
  );
};
