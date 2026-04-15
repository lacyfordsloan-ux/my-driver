'use client';

import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  const toggleMenu = () => window.dispatchEvent(new CustomEvent('toggle-nav-drawer'));

  return (
    <main className="min-h-dvh flex flex-col bg-surface overflow-x-hidden">
      {/* Header */}
      <header className="app-header app-header-fixed bg-surface/80 backdrop-blur-md flex items-center px-4 h-16 border-b border-outline-variant/10 sticky top-0 z-50">
        <button
          onClick={toggleMenu}
          className="mobile-menu-btn w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95 duration-150 text-primary"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 className="ml-2 font-['Manrope'] font-bold text-lg tracking-tight text-primary uppercase">Подписка</h1>
      </header>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto scroll-touch">
        <div className="page-content px-6 py-8 space-y-6">

          {/* Premium Card Visualization */}
          <section className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-[#FF5540]/30 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-[1.6/1] w-full rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/premium_card_1775918001759.png"
                alt="Premium Membership"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-5 left-6 text-white text-left">
                <p className="font-['Manrope'] font-bold text-lg uppercase tracking-widest text-[#FFB4A8]">Premium Pass</p>
                <p className="text-[10px] opacity-60 uppercase tracking-tighter">Unlimited Order Access</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-['Manrope'] font-extrabold text-3xl text-on-surface tracking-tighter leading-tight mb-3">
              Выберите Ваш <br/><span className="text-primary italic">премиум</span> доступ
            </h2>
            <div className="h-1 w-12 bg-primary rounded-full"></div>
          </section>

          {/* Tariff options */}
          <div className="space-y-4">
            <label className="block group cursor-pointer active:scale-[0.98] transition-all duration-150">
              <input defaultChecked className="hidden peer" name="tariff" type="radio"/>
              <div className="bg-surface-container-low border border-outline-variant/5 peer-checked:border-primary/50 p-6 rounded-2xl flex items-center justify-between transition-all duration-200 shadow-sm peer-checked:shadow-primary/5">
                <div className="flex flex-col text-left">
                  <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-widest mb-1 opacity-60 underline decoration-primary/30">Оптимальный</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-['Manrope'] font-bold text-xl text-on-surface">24 Часа</span>
                    <span className="text-primary font-black text-2xl">— 150 ₽</span>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-outline-variant/50 flex items-center justify-center peer-checked:border-primary peer-checked:bg-primary transition-all">
                  <span className="material-symbols-outlined text-on-primary text-sm scale-0 peer-checked:scale-100 transition-transform">check</span>
                </div>
              </div>
            </label>

            <label className="block group cursor-pointer active:scale-[0.98] transition-all duration-150">
              <input className="hidden peer" name="tariff" type="radio"/>
              <div className="bg-surface-container-low border border-outline-variant/5 peer-checked:border-primary/50 p-6 rounded-2xl flex items-center justify-between transition-all duration-200 shadow-sm peer-checked:shadow-primary/5">
                <div className="flex flex-col text-left">
                  <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-widest mb-1 opacity-60">Выгодный</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-['Manrope'] font-bold text-xl text-on-surface">30 Дней</span>
                    <span className="text-primary font-black text-2xl">— 3000 ₽</span>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-outline-variant/50 flex items-center justify-center peer-checked:border-primary peer-checked:bg-primary transition-all">
                  <span className="material-symbols-outlined text-on-primary text-sm scale-0 peer-checked:scale-100 transition-transform">check</span>
                </div>
              </div>
            </label>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-surface-container-lowest/50 border border-outline-variant/10">
            <div className="p-2 bg-primary/10 rounded-full">
              <span className="material-symbols-outlined text-primary text-base">auto_awesome</span>
            </div>
            <p className="text-on-surface-variant/80 text-xs text-left leading-relaxed">
              Бесплатное ночное окно <span className="text-on-surface font-bold">(01:00 — 08:00 МСК)</span>. <br/>
              Активно для всех, кто приобретал подписку хотя бы раз.
            </p>
          </div>

          {/* CTA — flows below content, centered on desktop */}
          <div
            className="desktop-cta-wrapper sticky bottom-0 -mx-6 px-6 pb-6 pt-8"
            style={{ background: 'linear-gradient(to top, var(--surface) 60%, transparent)' }}
          >
            <button
              onClick={() => alert('Переход к оплате ЮKassa...')}
              className="w-full h-16 bg-gradient-to-r from-primary to-[#FF5540] rounded-full flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all duration-150 group"
            >
              <span className="material-symbols-outlined text-black text-2xl group-hover:rotate-12 transition-transform">account_balance</span>
              <span className="text-black font-['Manrope'] font-bold uppercase tracking-widest text-xs">Оплатить через СБП</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
