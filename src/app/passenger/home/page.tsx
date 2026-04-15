'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Page() {
  const router = useRouter();
  const [userRequests, setUserRequests] = useState<any[]>([]);

  useEffect(() => {
    localStorage.setItem('app-role', 'passenger');
    sessionStorage.setItem('tab-role', 'passenger');
    const loadRequests = () => {
      const saved = JSON.parse(localStorage.getItem('user-ride-announcements') || '[]');
      setUserRequests(saved);
    };
    loadRequests();
    // Refresh if other tabs/windows change storage
    window.addEventListener('storage', loadRequests);
    return () => window.removeEventListener('storage', loadRequests);
  }, []);

  const handleCancel = (id: string) => {
    const updated = userRequests.filter(req => req.id !== id);
    localStorage.setItem('user-ride-announcements', JSON.stringify(updated));
    setUserRequests(updated);
  };

  const mockRequests = [
    { id: '1', from: 'ул. Ленина, 10', to: 'Центральный Парк', price: '450 ₽', name: 'Дмитрий', time: '2 мин. назад', avatar: 'Д' },
    { id: '2', from: 'ЖК «Маяк»', to: 'Аэропорт Шереметьево', price: '1 200 ₽', name: 'Елена', time: '5 мин. назад', avatar: 'Е' },
    { id: '3', from: 'ТЦ «Атриум»', to: 'Метро Китай-город', price: '300 ₽', name: 'Максим', time: '12 мин. назад', avatar: 'М' },
    { id: '4', from: 'Варшавское ш.', to: 'Подольск, Центр', price: '850 ₽', name: 'Анна', time: '15 мин. назад', avatar: 'А' },
  ];

  // Combine user requests (first) and mock requests
  const allRequests = [...userRequests, ...mockRequests];

  const toggleMenu = () => window.dispatchEvent(new CustomEvent('toggle-nav-drawer'));

  return (
    <main className="min-h-dvh flex flex-col bg-surface overflow-hidden">
      {/* Header */}
      <header
        className="app-header app-header-fixed bg-background/90 backdrop-blur-xl border-b border-outline-variant/15 flex items-center justify-between px-4 z-50"
        style={{ height: 'calc(3.5rem + var(--sat))', paddingTop: 'var(--sat)' }}
      >
        <div className="flex items-center gap-2">
          {/* Mobile menu button — hidden on desktop */}
          <button
            onClick={toggleMenu}
            className="mobile-menu-btn w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-primary"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <h1 className="font-['Manrope'] text-lg font-black tracking-widest uppercase text-primary">Пассажир</h1>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
          <span className="material-symbols-outlined text-primary" style={{ fontSize: '14px' }}>location_on</span>
          <span className="text-[11px] font-black text-primary uppercase tracking-widest">Москва</span>
        </div>
      </header>

      {/* Scrollable content */}
      <div
        className="flex-1 overflow-y-auto scroll-touch"
        style={{ paddingBottom: 'calc(8rem + var(--sab))' }}
      >
        <div className="page-content py-6 px-4">
          <h2 className="font-['Manrope'] text-2xl lg:text-3xl font-black text-white leading-tight mb-1 tracking-tighter">
            Активные <span className="text-primary italic">Объявления</span>
          </h2>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-[0.15em] opacity-40 mb-5">
            Объявления в вашем городе
          </p>

          {/* Feed Grid */}
          <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
            {allRequests.map((request) => (
              <div 
                key={request.id} 
                className={`relative group bg-surface-container-low border ${request.isUserOwned ? 'border-primary/30' : 'border-outline-variant/5'} rounded-3xl p-5 transition-all shadow-lg overflow-hidden`}
              >
                {request.isUserOwned && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-primary px-3 py-1 rounded-bl-xl shadow-lg">
                      <span className="text-[10px] font-black text-black uppercase tracking-widest">Моё</span>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="size-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black border border-primary/10 flex-shrink-0 text-base">
                      {request.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white uppercase tracking-tight">{request.name}</p>
                      <p className="text-[10px] text-on-surface-variant font-bold opacity-40 uppercase tracking-widest">{request.time}</p>
                    </div>
                  </div>
                  {/* Price hidden per user request */}
                  {/* <p className="text-primary font-black text-lg">{request.price}</p> */}
                </div>

                <div className="space-y-2.5 relative pl-5 mb-4">
                  <div className="absolute left-2 top-1.5 bottom-1.5 w-0.5 bg-outline-variant/20 rounded-full"></div>
                  <div className="relative">
                    <div className="absolute -left-[14px] top-1 size-2 rounded-full bg-primary/60 border border-primary"></div>
                    <p className="text-xs font-bold text-on-surface-variant/80 uppercase tracking-tight truncate">{request.from}</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[14px] top-1 size-2 rounded-full border-2 border-primary bg-surface"></div>
                    <p className="text-xs font-bold text-white uppercase tracking-tight truncate">{request.to}</p>
                  </div>
                </div>

                {request.isUserOwned && (
                  <button
                    onClick={() => handleCancel(request.id)}
                    className="w-full py-2.5 rounded-xl bg-surface-container-high border border-outline-variant/10 text-primary-container font-black text-[10px] uppercase tracking-widest hover:bg-primary/5 hover:border-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">cancel</span>
                    Отменить объявление
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 text-center opacity-20">
            <span className="material-symbols-outlined text-3xl block mb-1">auto_awesome</span>
            <p className="text-[10px] font-black uppercase tracking-widest">Конец списка</p>
          </div>
        </div>
      </div>

      {/* FAB - Adjusted Label/Icon */}
      <button
        onClick={() => router.push('/passenger/create-request')}
        className="mobile-fab fixed left-1/2 -translate-x-1/2 z-50 h-14 pr-6 pl-5 bg-gradient-to-br from-[#FFB4A8] to-[#FF5540] text-black rounded-full shadow-[0_8px_32px_rgba(255,180,168,0.4)] flex items-center justify-center gap-2 active:scale-95 hover:scale-105 transition-all w-[calc(100%-2.5rem)] max-w-[400px]"
        style={{ bottom: 'calc(6rem + var(--sab))' }}
      >
        <span className="material-symbols-outlined font-black text-2xl">add_circle</span>
        <span className="font-['Manrope'] font-black text-[10px] uppercase tracking-widest">Создать объявление</span>
      </button>

      {/* Bottom Nav — hidden on desktop */}
      <nav
        className="mobile-bottom-nav fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] z-50 bg-surface/95 backdrop-blur-xl border-t border-outline-variant/10 px-8 pt-3 flex justify-between items-center"
        style={{ paddingBottom: 'calc(0.75rem + var(--sab))' }}
      >
        <button onClick={() => router.push('/passenger/home')} className="flex flex-col items-center gap-1 text-primary min-w-[60px]">
          <div className="size-10 flex items-center justify-center rounded-2xl bg-primary/10">
            <span className="material-symbols-outlined font-black">feed</span>
          </div>
          <span className="text-[10px] font-black uppercase tracking-tighter">Объявления</span>
        </button>
        <button onClick={() => router.push('/profile-settings')} className="flex flex-col items-center gap-1 text-on-surface-variant/40 min-w-[60px]">
          <div className="size-10 flex items-center justify-center">
            <span className="material-symbols-outlined">person</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Анкета</span>
        </button>
        <button onClick={() => router.push('/support')} className="flex flex-col items-center gap-1 text-on-surface-variant/40 min-w-[60px]">
          <div className="size-10 flex items-center justify-center">
            <span className="material-symbols-outlined">help_center</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Служба</span>
        </button>
      </nav>
    </main>
  );
}
