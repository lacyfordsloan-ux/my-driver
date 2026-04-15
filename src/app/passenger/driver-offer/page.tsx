'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { io, Socket } from 'socket.io-client';
import { getCarSvgPath } from '@/utils/carData';

export default function Page() {
  const router = useRouter();
  const [offer, setOffer] = useState<any>(null);
  const socketRef = React.useRef<Socket | null>(null);

  useEffect(() => {
    localStorage.setItem('app-role', 'passenger');
    const socketUrl = `${window.location.protocol}//${window.location.hostname}:3001`;
    socketRef.current = io(socketUrl);
    
    const saved = localStorage.getItem('pending-driver-offer');
    if (saved) {
      setOffer(JSON.parse(saved));
    } else {
      // Mock for development if nothing in storage
      setOffer({
        price: '550',
        driverInfo: {
          name: 'Александр Д.',
          rating: '4.9',
          carBrand: 'Lada',
          carModel: 'Granta',
          carColor: 'Красный',
          car: 'Lada Granta',
          trips: '1,240'
        }
      });
    }
  }, []);

  const handleDecline = () => {
    if (offer?.rideId && socketRef.current) {
      socketRef.current.emit('offer_declined', { rideId: offer.rideId });
    }
    localStorage.removeItem('pending-driver-offer');
    router.back();
  };

  const handleAccept = () => {
    if (offer?.rideId && socketRef.current) {
      socketRef.current.emit('ride_started', { rideId: offer.rideId });
    }

    // 1. Remove the announcement from active announcements
    try {
      const activeAnnouncements = JSON.parse(localStorage.getItem('user-ride-announcements') || '[]');
      const updatedAnnouncements = activeAnnouncements.filter((ad: any) => ad.id !== offer?.rideId);
      localStorage.setItem('user-ride-announcements', JSON.stringify(updatedAnnouncements));
    } catch (e) {
      console.warn('Failed to update active announcements list', e);
    }

    // 2. Setup active ride
    localStorage.setItem('active-ride-id', offer?.rideId || 'ride-123');
    localStorage.setItem('active-ride-data', JSON.stringify(offer));
    localStorage.removeItem('pending-driver-offer');
    router.push('/passenger/home');
  };

  if (!offer) return null;

  const carSvg = getCarSvgPath(
    offer.driverInfo?.carBrand || '',
    offer.driverInfo?.carModel || '',
    offer.driverInfo?.carColor || ''
  );

  return (
    <main className="min-h-dvh bg-surface flex flex-col items-center justify-center p-6 text-center">
      <div className="w-full max-w-md bg-surface-container-low border border-outline-variant/10 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0"></div>
        
        <div className="mb-6">
          <div className="size-20 rounded-2xl bg-primary/10 mx-auto flex items-center justify-center text-primary font-black text-3xl border border-primary/20 mb-4 shadow-inner">
            {offer.driverInfo?.name?.charAt(0) || 'D'}
          </div>
          <h1 className="font-['Manrope'] text-xl font-black text-white mb-1 uppercase tracking-tight">
            {offer.driverInfo?.name || 'Водитель'}
          </h1>
          <div className="flex items-center justify-center gap-2 mb-4">
             <div className="bg-primary/10 border border-primary/20 px-3 py-1 rounded-full flex items-center gap-1.5">
               <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
               <span className="text-xs font-black text-primary">{offer.driverInfo?.rating || '5.0'}</span>
             </div>
             <span className="text-on-surface-variant/40 text-[10px] font-bold uppercase tracking-widest">
               {offer.driverInfo?.trips || '0'} поездок
             </span>
          </div>

          {/* New Car SVG Display */}
          <div className="relative h-40 w-full mb-6 bg-surface-container-lowest rounded-3xl border border-outline-variant/5 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tl from-primary/5 via-transparent to-transparent opacity-50"></div>
            <img 
              src={carSvg} 
              alt="Car" 
              className="w-full h-full object-contain p-4 drop-shadow-[0_10px_15px_rgba(0,0,0,0.4)] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-2 right-4">
               <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">
                {offer.driverInfo?.carColor}
               </p>
            </div>
          </div>

          <p className="text-white font-black text-sm uppercase tracking-widest">
            {offer.driverInfo?.car || 'Автомобиль'}
          </p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/5 rounded-3xl p-6 mb-8">
          <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1 opacity-50">Предложенная цена</p>
          <div className="text-5xl font-['Manrope'] font-black text-white">
            {offer.price} <span className="text-xl text-primary font-bold">₽</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <button
            onClick={handleAccept}
            className="w-full h-16 bg-primary text-black rounded-3xl font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/30 active:scale-[0.97] transition-all hover:brightness-110 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">check_circle</span>
            Подтвердить
          </button>
          <button
            onClick={handleDecline}
            className="w-full h-16 bg-[#2A2A2A] border border-white/5 text-white/50 rounded-3xl font-black uppercase tracking-widest text-sm active:scale-[0.97] transition-all hover:bg-[#333333] flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">cancel</span>
            Отказаться
          </button>
        </div>
      </div>
    </main>
  );
}
