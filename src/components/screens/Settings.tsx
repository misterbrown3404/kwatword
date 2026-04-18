import React from 'react';
import { User, Music, Zap, Battery, Smartphone, ShieldCheck, Trash2 } from 'lucide-react';

export const Settings: React.FC = () => {
  return (
    <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto space-y-8">
      <section className="mb-10">
        <h2 className="font-headline font-extrabold text-4xl text-on-surface tracking-tight leading-tight">Settings</h2>
        <p className="text-on-surface-variant font-medium mt-1">Customize your word-battle experience.</p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <User className="w-5 h-5 text-primary" />
          <h3 className="font-headline font-bold text-lg">Account</h3>
        </div>
        <div className="bg-white rounded-2xl p-6 space-y-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center border-2 border-primary/5">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="font-headline font-bold text-on-surface">Amara Kwat</p>
                <p className="text-on-surface-variant text-sm">Member since 2024</p>
              </div>
            </div>
            <button className="bg-primary text-on-primary px-4 py-2 rounded-xl font-bold text-sm hover:opacity-90 active:scale-95 transition-all">
              Edit
            </button>
          </div>
          <div className="pt-4 border-t border-on-surface/5 flex flex-col sm:flex-row gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 bg-surface-container-low py-3 rounded-xl font-bold text-sm text-on-surface hover:bg-surface-container-highest transition-colors">
              <img className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3g3W__HXjYKEC0Zn3yNUVXi-ctMvNgQ43CgBQpTmGoyHe2hOINtd-l4x43TC5itAftOUedk2o3Kk5RxjcSP0gnOde2-3N8Z2vE83O25CGaHdyd8T6_8n7RXOk8lUH8xXyhqgAwqsRCyK0dz-PKsj9IH1zzEl4w1YmgYydO_fko5YSROrEVC2TbUbfKCZ9S06nVoB_AyKRdvMVEX0cPOVeFR1-JCcO72nr8Fw7M-kVDdoAHKDx8OYzaZs7T0uBcUdiea6tbf6Ys6fK" alt="Google" />
              Link Google
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-surface-container-low py-3 rounded-xl font-bold text-sm text-on-surface hover:bg-surface-container-highest transition-colors">
              <Smartphone className="w-5 h-5" />
              Link Phone
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <Music className="w-5 h-5 text-primary" />
          <h3 className="font-headline font-bold text-lg">Audio</h3>
        </div>
        <div className="bg-white rounded-2xl p-6 space-y-8 shadow-sm font-bold">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label>Music Volume</label>
              <span className="text-primary">80%</span>
            </div>
            <div className="relative w-full h-2 bg-primary-container rounded-full overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-[80%] bg-primary" />
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label>SFX Volume</label>
              <span className="text-primary">65%</span>
            </div>
            <div className="relative w-full h-2 bg-primary-container rounded-full overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-[65%] bg-primary" />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <Zap className="w-5 h-5 text-primary" />
          <h3 className="font-headline font-bold text-lg">Optimization</h3>
        </div>
        <div className="bg-white rounded-2xl p-6 gap-6 shadow-sm flex flex-col">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-bold">Battery Saver Mode</p>
              <p className="text-on-surface-variant text-xs">Reduce frame rate for long sessions</p>
            </div>
            <div className="w-12 h-6 bg-surface-container-highest rounded-full p-1 cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
            </div>
          </div>
          <div className="flex justify-between items-center border-t border-on-surface/5 pt-6">
            <div>
              <p className="font-bold">Data Saver Mode</p>
              <p className="text-on-surface-variant text-xs">Compress assets for low bandwidth</p>
            </div>
            <div className="w-12 h-6 bg-primary rounded-full p-1 cursor-pointer flex justify-end">
              <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
            </div>
          </div>
        </div>
      </section>

      <footer className="pt-8 flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <p className="text-on-surface-variant font-bold text-[10px] tracking-widest opacity-40 uppercase">Version 1.0.4</p>
          <div className="flex gap-4">
            <a href="#" className="text-primary font-bold text-sm">Terms</a>
            <span className="opacity-20">•</span>
            <a href="#" className="text-primary font-bold text-sm">Privacy</a>
          </div>
        </div>
        <button className="text-error font-bold text-sm flex items-center gap-2 hover:bg-error/5 px-4 py-2 rounded-full transition-colors">
          <Trash2 className="w-4 h-4" />
          Delete Account
        </button>
      </footer>
    </main>
  );
};
