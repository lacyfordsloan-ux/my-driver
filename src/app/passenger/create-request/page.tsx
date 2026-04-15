'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NotificationModal } from '@/components/NotificationModal';

export default function Page() {
  const router = useRouter();
  const [fromName, setFromName] = useState('');
  const [toName, setToName] = useState('');
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ isOpen: boolean; title: string; message: string; type: 'success' | 'error' | 'info' | 'warning' }>({
    isOpen: false,
    title: '',
    message: '',
    type: 'info'
  });

  const handleSubmit = async () => {
    if (!fromName || !toName) {
      setNotification({
        isOpen: true,
        title: 'Заполните данные',
        message: 'Пожалуйста, заполните все адреса для построения маршрута.',
        type: 'warning'
      });
      return;
    }

    setLoading(true);
    try {
      // Save locally to localStorage to simulate real-time update
      const newRequest = {
        id: `user-${Date.now()}`,
        from: fromName,
        to: toName,
        price: 'Цена договорная',
        name: localStorage.getItem('user-name') || 'Я',
        rating: localStorage.getItem('user-rating') || '5.0',
        avatarId: localStorage.getItem('user-avatar') || 'avatar1',
        tripCount: localStorage.getItem('user-trip-count') || '0',
        time: 'Только что',
        avatar: (localStorage.getItem('user-name') || 'Я').charAt(0),
        isUserOwned: true,
      };

      const existingRequests = JSON.parse(localStorage.getItem('user-ride-announcements') || '[]');
      localStorage.setItem('user-ride-announcements', JSON.stringify([newRequest, ...existingRequests]));

      setNotification({
        isOpen: true,
        title: 'Успешно!',
        message: 'Объявление опубликовано! Ожидайте предложений от водителей.',
        type: 'success'
      });
    } catch (err) {
      setNotification({
        isOpen: true,
        title: 'Ошибка',
        message: 'Произошла ошибка при создании заявки. Попробуйте снова.',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationClose = () => {
    const isSuccess = notification.type === 'success';
    setNotification({ ...notification, isOpen: false });
    if (isSuccess) {
      router.push('/passenger/home');
    }
  };

  return (
    <main className="min-h-dvh flex flex-col bg-surface overflow-y-auto scroll-smooth">
      <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-md flex items-center justify-between px-4 h-16 border-b border-outline-variant/10 flex-shrink-0"
        style={{ paddingTop: 'var(--sat)' }}
      >
        <div className="flex items-center">
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('toggle-nav-drawer'))}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-primary"
          >
            <span className="material-symbols-outlined text-xl">menu</span>
          </button>
          <h1 className="ml-2 font-['Manrope'] font-bold text-base tracking-tight text-primary uppercase">Создать объявление</h1>
        </div>
        <button 
          onClick={() => router.push('/profile-settings')}
          className="w-9 h-9 rounded-full overflow-hidden border border-primary/20 bg-surface-container-high"
        >
          <span className="material-symbols-outlined text-primary text-xl flex items-center justify-center h-full">person</span>
        </button>
      </header>

      <NotificationModal
        isOpen={notification.isOpen}
        onClose={handleNotificationClose}
        title={notification.title}
        message={notification.message}
        type={notification.type}
      />

      <div className="flex-grow px-5 pt-6 pb-24 max-w-2xl mx-auto w-full">
        <div className="space-y-3 mb-6">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-primary text-lg">location_on</span>
            </div>
            <input
              className="w-full h-12 pl-11 pr-4 bg-surface-container-low border border-outline-variant/5 rounded-xl text-on-surface placeholder:text-on-surface-variant/40 focus:ring-1 focus:ring-primary/30 transition-all text-sm outline-none"
              placeholder="Откуда (Адрес)"
              type="text"
              value={fromName}
              onChange={(e) => setFromName(e.target.value)}
            />
          </div>
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-primary-container text-lg">trip_origin</span>
            </div>
            <input
              className="w-full h-12 pl-11 pr-4 bg-surface-container-low border border-outline-variant/5 rounded-xl text-on-surface placeholder:text-on-surface-variant/40 focus:ring-1 focus:ring-primary/30 transition-all text-sm outline-none"
              placeholder="Куда (Адрес)"
              type="text"
              value={toName}
              onChange={(e) => setToName(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-[10px] uppercase tracking-widest text-on-surface-variant/60 font-black mb-3 ml-1">Когда едем?</h2>
          <div className="bg-surface-container-low p-1 rounded-xl flex items-center w-full">
            <button className="flex-1 py-2 px-4 rounded-lg bg-surface-container-high text-primary font-bold text-xs transition-all shadow-sm">
              Сейчас
            </button>
            <button className="flex-1 py-2 px-4 rounded-lg text-on-surface-variant/60 font-medium text-xs hover:bg-surface-container-highest/50 transition-all">
              Позже
            </button>
          </div>
        </div>

        <div className="bg-surface-container-lowest/40 rounded-xl p-4 flex items-start gap-4 mb-6 border border-outline-variant/5">
          <div className="p-2.5 rounded-full bg-surface-container-highest">
            <span className="material-symbols-outlined text-primary text-xl">payments</span>
          </div>
          <div>
            <p className="text-sm text-on-surface leading-relaxed font-semibold">Водитель предложит цену</p>
            <p className="text-[11px] text-on-surface-variant/40 mt-0.5">Вы сможете выбрать лучшее предложение из списка.</p>
          </div>
        </div>

        <div className="w-full h-44 rounded-2xl overflow-hidden relative shadow-lg border border-outline-variant/10 group">
          <img 
            src="/map_visual_asset_1775917982703.png" 
            alt="Map Preview" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
            <span className="text-[9px] font-bold uppercase tracking-widest text-white/50">Построение маршрута...</span>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 left-0 w-full flex justify-center p-4 z-50 bg-gradient-to-t from-surface via-surface to-transparent"
        style={{ paddingBottom: 'calc(1.5rem + var(--sab))' }}
      >
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex flex-row items-center justify-center w-full h-12 bg-gradient-to-br from-[#FFB4A8] to-[#FF5540] rounded-full hover:brightness-110 active:scale-[0.98] transition-all duration-200 group disabled:opacity-50 shadow-xl shadow-primary/20"
        >
          <span className="material-symbols-outlined text-[#5C0000] text-xl mr-2">publish</span>
          <span className="font-['Manrope'] font-black uppercase tracking-widest text-[11px] text-[#5C0000]">{loading ? 'Публикация...' : 'Опубликовать объявление'}</span>
        </button>
      </div>
    </main>
  );
}
