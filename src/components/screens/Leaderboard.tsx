import React from 'react';
import { Crown, Star, Zap } from 'lucide-react';

export const Leaderboard: React.FC = () => {
  return (
    <main className="flex-grow pt-24 pb-32 px-4 max-w-2xl mx-auto w-full">
      <div className="flex justify-center mb-10">
        <div className="bg-surface-container-low p-1.5 rounded-full flex gap-1 items-center shadow-inner">
          <button className="px-6 py-2.5 rounded-full text-sm font-bold bg-secondary-container text-on-secondary shadow-md transition-all">Global</button>
          <button className="px-6 py-2.5 rounded-full text-sm font-bold text-on-surface-variant hover:bg-white transition-all">Local (Cameroon)</button>
        </div>
      </div>

      <div className="relative flex items-end justify-center gap-2 mb-12 mt-16 px-2">
        {/* Rank 2 */}
        <div className="flex flex-col items-center flex-1 max-w-[100px]">
          <div className="relative mb-3">
            <div className="w-16 h-16 rounded-2xl bg-surface-container-highest flex items-center justify-center border-2 border-on-surface/10 -rotate-[4deg] shadow-lg overflow-hidden">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2i6nRz_axcAAa_q2lCmsCj9VHhKIoquXJIONtFCP95bOFkCzMHaQf_yLVDgvgngTepP5z98JMWOO3YPZzp8AZKNWX7KHdHnkakHa0Ks_7RgQ2XORoBTmyBJLdRbST-1b1aNngpdjzdFLLeRPllFFzFy_y3bwFFaUkgJTTzB3d_o0JeQjQ6GzOy9y2cjUKhjtF2jDZvUlA_gVqGdho8Dkem7JXmuLjJwANJ4WaLqjPnpdOEEVHF-ubFuFYcNCIL6gM07a-eYPo68sH" alt="Rank 2" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-surface-container-highest border-2 border-on-surface/20 flex items-center justify-center font-bold text-on-surface shadow-md">2</div>
          </div>
          <p className="font-bold text-sm text-center truncate w-full">Zizou.kwat</p>
          <p className="text-[10px] font-bold text-primary flex items-center gap-1">
            <Zap className="w-3 h-3 fill-current" /> 14,250
          </p>
        </div>

        {/* Rank 1 */}
        <div className="flex flex-col items-center flex-1 max-w-[140px] -mt-8">
          <div className="relative mb-4">
            <Crown className="absolute -top-10 left-1/2 -translate-x-1/2 text-secondary-fixed w-12 h-12 drop-shadow-lg fill-current" />
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-primary-fixed p-1 shadow-2xl">
              <div className="w-full h-full rounded-[20px] bg-white flex items-center justify-center overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCz246IJ6FRjnjGJtz-EVgR2NRPo4kuYpi2ZPzKJT0DQgq_rE5jGBfbJtq-O69kP2Wnt5-3D6ZNCHmm2G3fihtfpqbujZM9QcxegdPcJhQvrdvR9SlEWR0ZoXX3USVvw39ucbOpTgN2Jqh6EUlFLuGHp1szMzZmCfb7rEA_EMTbRvxZkRlUse5o0rxZgJjmXADsOteHqD_PhqNvFa8C6pky9Bxv5qfrvnB5OnRG5xdFznpKUmFelK7BSANIaajMyKZc1S5KTQhtO7bo" alt="Rank 1" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-secondary-fixed text-on-secondary px-4 py-1 rounded-full font-black text-lg shadow-xl ring-4 ring-surface">1</div>
          </div>
          <p className="font-black text-base text-center truncate w-full">WordSensei</p>
          <p className="text-xs font-black text-secondary flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-current" /> 18,920
          </p>
        </div>

        {/* Rank 3 */}
        <div className="flex flex-col items-center flex-1 max-w-[100px]">
          <div className="relative mb-3">
            <div className="w-16 h-16 rounded-2xl bg-surface-container-high flex items-center justify-center border-2 border-on-surface/5 rotate-[4deg] shadow-lg overflow-hidden">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpS_-VDXVnXRXkm0ZmzKoY3V9bLblW5nwjCT8vj6gQiUg9wNUhc6uHo40EPD97r-BZnz_TVKG-HvW9MIi1XZo0LMUvzHHc7RZR8WsxgVfw3qv65JHr8JHcwsFnHzmgg5Dq0S0BU0_Brgk8bPeuugxztqGjhj9-V5NwNKzlTLYC8mNnQ-V19rurqr9IJiSO-lKgAVuG6CpEj3ir8LusCNCQbDLdHXqSuG6AB-sHljDNFWcuodGaTU6SUj4GgR1WSjOUdr-RZwn6J5-1" alt="Rank 3" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-2 -left-2 w-8 h-8 rounded-full bg-[#fceee0] border-2 border-secondary/20 flex items-center justify-center font-bold text-secondary shadow-md">3</div>
          </div>
          <p className="font-bold text-sm text-center truncate w-full">Mboa_King</p>
          <p className="text-[10px] font-bold text-primary flex items-center gap-1">
            <Zap className="w-3 h-3 fill-current" /> 12,800
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {[
          { rank: 4, name: 'Nala_Duala', lvl: 'Legend', score: '11,405', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD25pS95_mjdezV8YIGcMARjnMRLs0pQH9GZYV5YHazKoLmjdCizdQI4FImhnH3nhA6Zhsh7zfDQDaHbjV0JP3Qc5nEfbuiWVqSCwS7V0RZPrI8DXWmSM8J378-yrTnl2-kaA9dsHf6jHU9G_VIGoxDILSFJCpbiaGPdogMQqomGhl3OlQ8PemqYCSn5uUu-id4He6HbxhPLGh5mP2xADr5sRzxUWN1gMuWD9k_F2hGGfcW19fwXbhL0JYFQXRtWP78QGyUfq2oaozC' },
          { rank: 5, name: 'Lagos_Wordy', lvl: 'Master', score: '10,920', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMYoY379lTO7ejOD4evaAiN9HCWJyFDgEMiGgrpE4CdrN_qSAtc7CuJ-RAHiF3jzqTjK8bwZkBJhlC6sWwUJogvBBbK54iNKFqv6xX4wqaRTpI1RFYNv8vsS1cfvdN4KfxufCwyEwtfqViyiu6yw0HaSiS9Mlbjjfr3UTZdOHMo66NbqgBYnUveOihm_CsTK9UqSmmFH7VpOOYBaXcZWGZbfb8XQ-l2pOSk_8myWK_x_XkcmIfNNpVWsIEYYFHO199F6MuQgAKJfES' }
        ].map(user => (
          <div key={user.rank} className="flex items-center gap-4 p-4 rounded-2xl bg-white hover:bg-surface-container-low transition-colors shadow-sm">
            <span className="w-6 font-bold text-on-surface-variant text-center">{user.rank}</span>
            <img className="w-12 h-12 rounded-xl bg-surface-container-highest" src={user.img} alt={user.name} referrerPolicy="no-referrer" />
            <div className="flex-grow">
              <h4 className="font-bold text-on-surface">{user.name}</h4>
              <p className="text-xs opacity-60">Lvl 42 • {user.lvl}</p>
            </div>
            <div className="text-right">
              <p className="font-black text-primary">{user.score}</p>
              <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">KwatPoints</p>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-24 left-0 right-0 z-40 px-4">
        <div className="max-w-2xl mx-auto bg-primary text-on-primary rounded-2xl p-4 flex items-center gap-4 shadow-xl">
          <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-black text-sm">124</span>
          <img className="w-10 h-10 rounded-lg bg-surface/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbSluIqoh6AT82PC-vywHuYZcwwhbRVli3K5lqWFUB7nkJHrs7CbLihWJkSCebxg75ih7fCu5bDVd7DEw5C0O93u22j1HfThsb-SalkEFrfpw7AjHvO45UjhRMz_IapdmPcymIaVo1IoVQg-iu6LjUZfkPhBFBYgztbp1vpKEekFwt9aOZKCYWVMEm3ui_3A_ncJ9sAuiKwAyIYBHZCbtV5zTsS1ZBn5RelvlQAfULeb16xnT939dfGHuKqlqkEfJGFFc-72EDMPSC" alt="Me" referrerPolicy="no-referrer" />
          <div className="flex-grow">
            <h4 className="font-bold text-sm">You (Amara_Kwat)</h4>
            <p className="text-[10px] opacity-70">Next rank in 1,450 pts</p>
          </div>
          <div className="text-right">
            <p className="font-black text-secondary-fixed">8,680</p>
            <p className="text-[10px] font-bold opacity-50 uppercase">KPoints</p>
          </div>
        </div>
      </div>
    </main>
  );
};
