'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { getCarSvgPath } from '@/utils/carData';

export default function Page() {
  const router = useRouter();
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  
  const [role, setRole] = useState<'passenger' | 'driver'>('passenger');
  const [rideData, setRideData] = useState<any>(null);
  const socketRef = useRef<Socket | null>(null);

  const isExiting = useRef(false);

  useEffect(() => {
    // 1. Load basic state (Prioritize URL param, then sessionStorage, then localStorage)
    const urlRole = searchParams?.get('role') as any;
    const sessionRole = sessionStorage.getItem('tab-role') as any;
    const localRole = localStorage.getItem('app-role') as any;

    let detectedRole: 'passenger' | 'driver' = 'passenger';
    if (urlRole === 'driver' || urlRole === 'passenger') {
      detectedRole = urlRole;
    } else if (sessionRole === 'driver' || sessionRole === 'passenger') {
      detectedRole = sessionRole;
    } else if (localRole === 'driver' || localRole === 'passenger') {
      detectedRole = localRole;
    }

    setRole(detectedRole);
    sessionStorage.setItem('tab-role', detectedRole); 
    console.log('ActiveRide: Detected role:', detectedRole);

    const savedData = localStorage.getItem('active-ride-data');
    if (savedData) {
      setRideData(JSON.parse(savedData));
    } else {
      const savedOffer = localStorage.getItem('pending-driver-offer');
      if (savedOffer) setRideData(JSON.parse(savedOffer));
    }

    // 2. Initialize Socket
    const socketUrl = `${window.location.protocol}//${window.location.hostname}:3001`;
    socketRef.current = io(socketUrl);

    socketRef.current.on('connect', () => {
      const data = savedData ? JSON.parse(savedData) : null;
      if (data?.rideId) {
        socketRef.current?.emit('join_chat', data.rideId);
      }
    });

    socketRef.current.on('ride_finished', () => {
      console.log('ActiveRide: Received ride_finished via socket');
      // Parent GlobalPulseButton also handles this and clears storage.
      // We just need to exit the iframe view.
      cleanupAndExit();
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  const cleanupAndExit = () => {
    if (isExiting.current) return;
    isExiting.current = true;

    // 1. Record Review and History locally before clearing (prevents race conditions)
    const currentData = localStorage.getItem('active-ride-data');
    if (currentData) {
      try {
        const parsed = JSON.parse(currentData);
        
        const finishedAt = new Date().toISOString();
        
        // 1. Record for Passenger (They rate the driver)
        const passengerPending = {
          rideId: rideData.rideId,
          targetName: rideData.driverInfo?.name || 'Водитель',
          targetRole: 'driver',
          targetPhotoId: rideData.driverInfo?.avatar || 'avatar1',
          targetRating: rideData.driverInfo?.rating || '5.0',
          targetReviewCount: Math.floor(Number(rideData.driverInfo?.tripCount || 10) * 0.8),
          targetTripCount: rideData.driverInfo?.tripCount || '0',
          carInfo: {
            brand: rideData.driverInfo?.carBrand || '',
            model: rideData.driverInfo?.carModel || '',
            color: rideData.driverInfo?.carColor || '',
            plate: rideData.driverInfo?.carPlate || ''
          },
          finishedAt: finishedAt,
          timestamp: Date.now()
        };
        localStorage.setItem('pending-review-passenger', JSON.stringify(passengerPending));

        // 2. Record for Driver (They rate the passenger)
        const driverPending = {
          rideId: rideData.rideId,
          targetName: rideData.passengerInfo?.firstName || 'Пассажир',
          targetRole: 'passenger',
          targetPhotoId: rideData.passengerInfo?.avatarId || 'avatar1',
          targetRating: rideData.passengerInfo?.rating || '5.0',
          targetReviewCount: Math.floor(Number(rideData.passengerInfo?.tripCount || 5) * 0.8),
          targetTripCount: rideData.passengerInfo?.tripCount || '0',
          carInfo: undefined,
          finishedAt: finishedAt,
          timestamp: Date.now()
        };
        localStorage.setItem('pending-review-driver', JSON.stringify(driverPending));

        // Add to History
        const historyData = JSON.parse(localStorage.getItem('ride-history') || '[]');
        if (!historyData.some((item: any) => item.id === parsed.rideId)) {
          const newHistoryItem = {
            id: parsed.rideId || `hist-${Date.now()}`,
            fromName: parsed.fromName || 'Неизвестно',
            toName: parsed.toName || 'Неизвестно',
            price: parsed.price,
            passengerName: parsed.passengerInfo?.firstName || (role === 'passenger' ? localStorage.getItem('user-name') : 'Пассажир'),
            passengerRating: parsed.passengerInfo?.rating || (role === 'passenger' ? localStorage.getItem('user-rating') : '5.0'),
            passengerAvatarId: parsed.passengerInfo?.avatarId || (role === 'passenger' ? localStorage.getItem('user-avatar') : 'avatar1'),
            driverName: parsed.driverInfo?.name || 'Водитель',
            driverRating: parsed.driverInfo?.rating || '4.8',
            driverAvatarId: parsed.driverInfo?.avatar || 'avatar1',
            carSummary: parsed.driverInfo?.carSummary,
            finishedAt: new Date().toISOString(),
            role: role
          };
          historyData.unshift(newHistoryItem);
          localStorage.setItem('ride-history', JSON.stringify(historyData));
        }
      } catch (e) {
        console.warn('ActiveRide: Failed to record trip end', e);
      }
    }

    // 2. Clear Storage
    localStorage.removeItem('active-ride-id');
    localStorage.removeItem('active-ride-data');
    localStorage.removeItem('pending-driver-offer');
    
    // Dispatch event for components in the SAME window (iframe parent)
    window.dispatchEvent(new Event('storage'));
    
    // 3. Redirect to home/requests
    router.push(role === 'passenger' ? '/passenger/home' : '/driver/requests');
  };

  const handleFinish = () => {
    if (socketRef.current && rideData?.rideId) {
      // Include full rideData in the finish event so everyone has the info 
      // even if their local storage is cleared or out of sync.
      socketRef.current.emit('ride_finished', { 
        rideId: rideData.rideId,
        rideData: rideData 
      });
    }
    cleanupAndExit();
  };

  const openMap = (type: 'yandex' | '2gis') => {
    const coords = '55.7558,37.6173';
    if (type === 'yandex') {
      window.open(`yandexmaps://maps.yandex.ru/?pt=${coords}&z=12&l=map`, '_blank');
    } else {
      window.open(`dgis://2gis.ru/routeSearch/rsType/car/to/${coords}`, '_blank');
    }
  };

  return (
    <main className="min-h-dvh flex flex-col bg-surface overflow-hidden">
      <header
        className="app-header app-header-fixed bg-background/90 backdrop-blur-xl border-b border-outline-variant/15 flex items-center px-4 z-50 shrink-0"
        style={{ height: 'calc(3.5rem + var(--sat))', paddingTop: 'var(--sat)' }}
      >
        <div className="size-11"></div>
        <h1 className="flex-1 text-center font-['Manrope'] text-lg font-black text-primary uppercase tracking-tight">
          {role === 'passenger' ? 'Ваша поездка' : 'Активный заказ'}
        </h1>
        <div className="size-11"></div>
      </header>

      <div className="flex-1 scroll-touch overflow-y-auto pb-8">
        <div className="page-content py-5 px-4 flex flex-col gap-4">
          
          <div className="bg-surface-container-low p-5 rounded-3xl border border-outline-variant/5 shadow-lg">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-4">
                <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 flex-shrink-0 relative overflow-hidden">
                   <span className="material-symbols-outlined text-4xl">
                     {role === 'passenger' ? 'person' : 'person_pin'}
                   </span>
                </div>
                <div>
                  <h2 className="font-['Manrope'] text-lg font-black text-white">
                    {role === 'passenger' 
                      ? (rideData?.driverInfo?.name || 'Загрузка...') 
                      : (rideData?.passengerInfo?.firstName || 'Пассажир')
                    }
                  </h2>
                  {role === 'passenger' && (
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="material-symbols-outlined text-primary" style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}>star</span>
                      <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">{rideData?.driverInfo?.rating || '5.0'} Рейтинг</p>
                    </div>
                  )}
                  {role === 'driver' && (
                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Ваш пассажир</p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <a href={`tel:${role === 'passenger' ? rideData?.driverInfo?.phone : '+70000000000'}`} className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-all">
                  <span className="material-symbols-outlined">call</span>
                </a>
                <button onClick={() => router.push('/chat')} className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-all">
                  <span className="material-symbols-outlined">chat</span>
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest/50 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex-1">
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] opacity-40 mb-1">
                  {role === 'passenger' ? 'Автомобиль' : 'Информация'}
                </p>
                <p className="text-sm font-bold text-white uppercase tracking-tight mb-2">
                  {role === 'passenger' ? (rideData?.driverInfo?.carSummary || 'Комфорт') : 'Поездка по городу'}
                </p>
                
                {/* SVG Preview in Active Ride */}
                {role === 'passenger' && (
                  <div className="h-24 w-full bg-surface-container-lowest rounded-xl border border-outline-variant/10 p-2 overflow-hidden relative">
                    <img 
                      src={getCarSvgPath(rideData?.driverInfo?.carBrand, rideData?.driverInfo?.carModel, rideData?.driverInfo?.carColor)} 
                      alt="Car" 
                      className="w-full h-full object-contain drop-shadow-lg"
                    />
                  </div>
                )}
              </div>
              <div className="text-right flex flex-col justify-end">
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] opacity-40 mb-1">Сумма</p>
                <p className="text-xl font-black text-white italic">{rideData?.price || '0'} ₽</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-3xl border border-outline-variant/5 shadow-lg">
             <p className="text-[10px] font-black text-primary uppercase tracking-widest opacity-50 mb-3">Навигация</p>
             <div className="grid grid-cols-2 gap-3">
                <button onClick={() => openMap('yandex')} className="h-14 bg-surface-container-high rounded-2xl flex items-center justify-center gap-2 border border-outline-variant/5 hover:bg-surface-container-highest transition-all group">
                  <span className="material-symbols-outlined text-primary/60 group-hover:text-primary">explore</span>
                  <span className="text-[10px] font-black uppercase tracking-widest">Яндекс Карты</span>
                </button>
                <button onClick={() => openMap('2gis')} className="h-14 bg-surface-container-high rounded-2xl flex items-center justify-center gap-2 border border-outline-variant/5 hover:bg-surface-container-highest transition-all group">
                   <span className="material-symbols-outlined text-primary/60 group-hover:text-primary">location_on</span>
                  <span className="text-[10px] font-black uppercase tracking-widest">2ГИС</span>
                </button>
             </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-3xl border border-primary/20 shadow-[0_8px_32px_rgba(255,180,168,0.1)] overflow-hidden relative">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <span className="material-symbols-outlined text-6xl">payments</span>
            </div>
            
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                <span className="text-[10px] font-black text-primary italic tracking-widest uppercase">СБП</span>
              </div>
              <p className="text-[11px] font-black text-primary uppercase tracking-widest">Перевод по СБП</p>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-2xl font-black text-white tracking-widest mb-1">
                  {role === 'passenger' ? (rideData?.driverInfo?.phone || '+7 000 000-00-00') : (rideData?.driverInfo?.phone || '+7 000 000-00-00')}
                </p>
                <div className="flex items-center gap-2 text-on-surface-variant font-bold text-[11px] uppercase tracking-widest opacity-50">
                  <span className="material-symbols-outlined text-base">account_balance</span>
                  <span>
                    {role === 'passenger' 
                      ? `${rideData?.driverInfo?.bank || 'Банк'} • ${rideData?.driverInfo?.fullName || 'Имя Отчество'}`
                      : 'Ваш номер для перевода'
                    }
                  </span>
                </div>
              </div>

              <div className="h-20 bg-surface-container-lowest rounded-2xl flex items-center justify-between px-5 border border-outline-variant/10">
                <span className="text-xs font-bold uppercase tracking-widest opacity-40">Сумма к оплате:</span>
                <span className="text-2xl font-black text-primary italic">{rideData?.price || '0'} ₽</span>
              </div>

              {role === 'passenger' && (
                <button className="w-full h-14 bg-primary text-black rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-all">
                  <span className="material-symbols-outlined">account_balance_wallet</span>
                  Оплатить по СБП
                </button>
              )}
            </div>
          </div>

          {role === 'driver' && (
            <div className="mt-4 pb-4">
               <button
                onClick={handleFinish}
                className="w-full h-16 rounded-3xl bg-gradient-to-br from-primary to-[#FF5540] text-black font-['Manrope'] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-primary/40 active:scale-[0.98] transition-all"
              >
                Завершить поездку
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
