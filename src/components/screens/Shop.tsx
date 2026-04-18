import React from 'react';
import { ShoppingCart, ShoppingBag, Coins, MessageSquare, Heart, Play, Trophy } from 'lucide-react';
import { useHaptics } from '@/hooks/useHaptics';

export const Shop: React.FC = () => {
  const { trigger } = useHaptics();
  const items = [
    { 
      name: 'Avatar Border: Gold', 
      price: 100, 
      desc: 'Stand out in the leaderboard.', 
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY5yZljPDbyxFcjxy4YM2cpGTAa9EdQ3D6XWWIspLu08rEex0F_O5ZXymDHMdpkn10SsRi1CKD5dlD_ynnigaxMVnNwpbTAxPGdTioBrw7PGW78zSyyM7Id8JJ6j6-EGtAxQs4a1VSiZGT0CTbgwZQAFfMTeeP_jqtV8yLgqjY2iKI0ZhHe75IInQlU5KiImXivC4hb20yxuAgK7g49h_UIfo7NWd6D0o6rA8LJypNLviJgX4InQFKPjIsyrk-8QVIHm-5ztQJHcqV' 
    },
    { 
      name: 'Chat Pack: Slang', 
      price: 50, 
      desc: '"On dit quoi?", "C\'est le mboa!"', 
      icon: MessageSquare,
      color: 'bg-tertiary-container text-tertiary'
    }
  ];

  return (
    <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto space-y-8">
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-headline flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-secondary fill-current" />
            Kwat Shop
          </h3>
          <span className="text-sm font-medium text-primary cursor-pointer hover:underline">View All Items</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <div key={i} className="glass-card p-5 rounded-3xl flex flex-col justify-between border border-on-surface/5 hover:scale-[1.02] transition-transform duration-300 shadow-sm">
              <div className="space-y-4">
                <div className="w-20 h-20 mx-auto rounded-3xl overflow-hidden shadow-lg border-2 border-primary/10 flex items-center justify-center">
                  {item.img ? (
                    <img className="w-full h-full object-cover" src={item.img} alt={item.name} referrerPolicy="no-referrer" />
                  ) : (
                    <div className={item.color + " w-full h-full flex items-center justify-center"}>
                      {item.icon && <item.icon className="w-10 h-10" />}
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <h4 className="font-bold text-on-surface">{item.name}</h4>
                  <p className="text-xs text-on-surface-variant mt-1 leading-tight">{item.desc}</p>
                </div>
              </div>
              <button className="mt-4 w-full bg-primary text-on-primary py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-primary/20">
                <Coins className="w-4 h-4 fill-current" />
                {item.price} KwatCoins
              </button>
            </div>
          ))}

          <div className="col-span-1 md:col-span-2 relative overflow-hidden bg-secondary-container p-6 rounded-[2.5rem] flex items-center justify-between shadow-xl shadow-secondary/20 group cursor-pointer transition-transform active:scale-[0.98]">
            <div className="z-10 flex flex-col gap-1">
              <h4 className="font-extrabold text-on-secondary-container text-[20px] leading-tight flex items-center gap-2">
                <Heart className="w-6 h-6 fill-on-secondary-container" />
                Energy Refill
              </h4>
              <p className="text-sm text-on-secondary-container/80 font-bold uppercase tracking-widest">+5 Hearts Now</p>
            </div>
            <button className="z-10 bg-secondary text-on-secondary px-8 py-4 rounded-full font-black flex items-center gap-2 active:scale-90 transition-transform shadow-lg">
              <Play className="w-5 h-5 fill-current" />
              WATCH AD
            </button>
            <div className="absolute -right-8 -bottom-8 opacity-10 rotate-12 group-hover:scale-110 transition-transform">
              <Heart className="w-32 h-32 fill-on-secondary-container" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low p-8 rounded-3xl border-dashed border-2 border-on-surface/10 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <Trophy className="w-10 h-10 text-primary mx-auto mb-3" />
        <p className="text-on-surface-variant text-sm font-bold uppercase tracking-widest">Global Status</p>
        <p className="text-on-surface font-headline font-extrabold text-xl mt-2 leading-tight">You are in the top 5% of players this week.</p>
        <p className="text-primary font-black mt-2 text-lg">Keep finding those words!</p>
      </section>
    </main>
  );
};
