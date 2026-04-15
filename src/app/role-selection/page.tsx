'use client';

import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  const handleRoleSelection = (role: 'passenger' | 'driver') => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('app-role', role);
      sessionStorage.setItem('tab-role', role);
    }
    router.push(role === 'driver' ? '/driver/requests' : '/passenger/home');
  };

  return (
    <main className="min-h-dvh flex flex-col bg-surface overflow-y-auto scroll-smooth">
      {/* Header */}
      <header
        className="app-header app-header-fixed bg-surface-container-low/80 backdrop-blur-md flex justify-between items-center w-full px-5 h-16 sticky top-0 z-50 border-b border-outline-variant/10 flex-shrink-0"
        style={{ paddingTop: 'var(--sat)' }}
      >
        <div className="flex items-center gap-3">
          <span className="font-['Manrope'] font-black text-lg text-primary tracking-widest uppercase ml-1">Мой Водитель</span>
        </div>
        <button
          onClick={() => router.push('/help')}
          className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center border border-outline-variant/10 cursor-pointer hover:bg-surface-container-highest transition-colors"
        >
          <span className="material-symbols-outlined text-lg text-primary">help_outline</span>
        </button>
      </header>

      <div className="flex-grow flex flex-col px-5 pt-8 pb-8 w-full page-content lg:max-w-4xl lg:mx-auto">
        {/* Title */}
        <div className="mb-8 lg:mb-12 lg:text-center">
          <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-3">
            <span className="text-primary font-bold text-[9px] uppercase tracking-widest">Premium Service</span>
          </div>
          <h1 className="font-['Manrope'] font-extrabold text-3xl lg:text-5xl tracking-tight text-white mb-2 leading-tight">
            Кто вы сегодня?
          </h1>
          <p className="text-on-surface-variant text-sm lg:text-base opacity-60 leading-relaxed">
            Выберите вашу роль для продолжения
          </p>
        </div>

        {/* Role Cards — vertical list on desktop, stacked on mobile */}
        <div className="flex flex-col gap-4 lg:gap-8 lg:max-w-2xl lg:mx-auto w-full">
          {/* Passenger */}
          <button
            onClick={() => handleRoleSelection('passenger')}
            className="group relative overflow-hidden bg-surface-container-low border border-outline-variant/5 rounded-3xl p-1 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-xl text-left w-full"
          >
            <div className="bg-surface-container-low rounded-[23px] p-5 lg:p-14 flex items-center gap-5 lg:gap-8 relative z-10 lg:min-h-[220px]">
              <div className="w-14 h-14 lg:w-24 lg:h-24 rounded-2xl lg:rounded-3xl bg-surface-container-highest flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500 flex-shrink-0 shadow-lg">
                <span className="material-symbols-outlined text-2xl lg:text-5xl">person</span>
              </div>
              <div className="flex-grow min-w-0">
                <h2 className="font-['Manrope'] font-black text-xl lg:text-3xl text-white mb-1 lg:mb-3">Пассажир</h2>
                <div className="flex items-center gap-2 mb-1 lg:mb-3">
                  <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0"></span>
                  <span className="text-on-surface-variant text-[10px] lg:text-[11px] font-black uppercase tracking-widest truncate">Активных водителей: 14</span>
                </div>
                <p className="hidden lg:block text-on-surface-variant/40 text-xs lg:text-sm leading-relaxed max-w-sm">
                  Закажите поездку в несколько кликов и наслаждайтесь комфортом премиум класса
                </p>
              </div>
              <span className="material-symbols-outlined text-primary/40 text-xl lg:text-2xl flex-shrink-0 group-hover:translate-x-1 group-hover:text-primary transition-all">arrow_forward_ios</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
          </button>

          {/* Driver */}
          <button
            onClick={() => handleRoleSelection('driver')}
            className="group relative overflow-hidden bg-surface-container-low border border-outline-variant/5 rounded-3xl p-1 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-xl text-left w-full"
          >
            <div className="bg-surface-container-low rounded-[23px] p-5 lg:p-14 flex items-center gap-5 lg:gap-8 relative z-10 lg:min-h-[220px]">
              <div className="w-14 h-14 lg:w-24 lg:h-24 rounded-2xl lg:rounded-3xl bg-surface-container-highest flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500 flex-shrink-0 shadow-lg">
                <span className="material-symbols-outlined text-2xl lg:text-5xl">directions_car</span>
              </div>
              <div className="flex-grow min-w-0">
                <h2 className="font-['Manrope'] font-bold text-xl lg:text-3xl text-white mb-1 lg:mb-3">Водитель</h2>
                <div className="flex items-center gap-2 mb-1 lg:mb-3">
                  <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-primary/50 flex-shrink-0"></span>
                  <span className="text-on-surface-variant text-[10px] lg:text-[11px] font-black uppercase tracking-widest truncate">Доступных заявок: 8</span>
                </div>
                <p className="hidden lg:block text-on-surface-variant/40 text-xs lg:text-sm leading-relaxed max-w-sm">
                  Получайте выгодные предложения и управляйте своим временем максимально эффективно
                </p>
              </div>
              <span className="material-symbols-outlined text-primary/40 text-xl lg:text-2xl flex-shrink-0 group-hover:translate-x-1 group-hover:text-primary transition-all">arrow_forward_ios</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
          </button>
        </div>

        {/* Footer badge */}
        <div className="mt-auto pt-10 flex flex-col items-center">
          <div className="relative flex items-center justify-center mb-3">
            <div className="absolute w-8 h-8 bg-primary/20 rounded-full animate-ping"></div>
            <div className="relative w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_12px_rgba(255,180,168,0.6)]"></div>
          </div>
          <p className="text-[9px] text-on-surface-variant/30 uppercase tracking-[0.3em] font-black">Premium Mobility</p>
        </div>
      </div>

      {/* Decorative blobs */}
      <div className="fixed -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none -z-0"></div>
      <div className="fixed -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-0"></div>
    </main>
  );
}
