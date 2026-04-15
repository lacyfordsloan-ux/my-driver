'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AVATAR_PRESETS = [
  { id: 'avatar1', icon: 'face', color: '#FFB4A8', bg: 'rgba(255,180,168,0.1)' },
  { id: 'avatar2', icon: 'face_5', color: '#B4E1FF', bg: 'rgba(180,225,255,0.1)' },
  { id: 'avatar3', icon: 'face_3', color: '#B4FFC7', bg: 'rgba(180,255,199,0.1)' },
  { id: 'avatar4', icon: 'face_6', color: '#E1B4FF', bg: 'rgba(225,180,255,0.1)' },
];

export default function Page() {
  const router = useRouter();
  const [role, setRole] = useState<'passenger' | 'driver'>('passenger');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('avatar1');
  const [plateNumber, setPlateNumber] = useState('');
  
  // Mocked data for rating and trip count
  const [rating, setRating] = useState(5.0);
  const [tripCount, setTripCount] = useState(12);

  useEffect(() => {
    const savedRole = localStorage.getItem('app-role') as 'passenger' | 'driver';
    if (savedRole) setRole(savedRole);

    const savedName = localStorage.getItem('user-name') || '';
    const nameParts = savedName.split(' ');
    setFirstName(nameParts[0] || '');
    setLastName(nameParts.slice(1).join(' ') || '');
    
    setPhone(localStorage.getItem('user-phone') || '');
    setSelectedAvatar(localStorage.getItem('user-avatar') || 'avatar1');
    setPlateNumber(localStorage.getItem('driver-car-plate') || '');
    
    // In a real app, these would come from a database
    setRating(Number(localStorage.getItem('user-rating')) || 5.0);
    setTripCount(Number(localStorage.getItem('user-trip-count')) || 12);
  }, []);

  const handleSave = () => {
    localStorage.setItem('user-name', `${firstName} ${lastName}`.trim());
    localStorage.setItem('user-phone', phone);
    localStorage.setItem('user-avatar', selectedAvatar);
    localStorage.setItem('driver-car-plate', plateNumber.toUpperCase().trim());
    
    console.log('Profile saved');
    router.back();
  };

  const currentAvatar = AVATAR_PRESETS.find(a => a.id === selectedAvatar) || AVATAR_PRESETS[0];

  return (
    <main className="min-h-dvh flex flex-col bg-surface">
      {/* Header */}
      <header
        className="app-header app-header-fixed flex items-center px-5 gap-3 border-b border-outline-variant/10 bg-surface/80 backdrop-blur-md sticky top-0 z-30"
        style={{ height: 'calc(3.5rem + var(--sat))', paddingTop: 'var(--sat)' }}
      >
        <button
          onClick={() => router.back()}
          className="size-11 flex items-center justify-center rounded-full bg-surface-container-low text-primary active:scale-90 hover:bg-surface-container-high transition-all flex-shrink-0"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="font-['Manrope'] text-2xl font-black tracking-tight text-white uppercase">Профиль</h1>
      </header>

      {/* Scrollable form */}
      <div className="flex-1 overflow-y-auto scroll-touch">
        <div className="page-content px-5 py-6 space-y-6"
          style={{ paddingBottom: 'calc(6rem + var(--sab))' }}
        >
          {/* Avatar Section */}
          <section className="flex flex-col items-center gap-6">
            <div 
              className="size-32 rounded-[2.5rem] flex items-center justify-center border-2 border-primary/20 shadow-2xl relative overflow-hidden"
              style={{ background: currentAvatar.bg, color: currentAvatar.color }}
            >
              <span className="material-symbols-outlined !text-6xl">{currentAvatar.icon}</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-1.5 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span 
                      key={star} 
                      className="material-symbols-outlined !text-sm text-primary"
                      style={{ fontVariationSettings: star <= Math.round(rating) ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <span className="text-sm font-black text-white italic">{rating.toFixed(1)}</span>
              </div>
              <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em]">
                {tripCount} завершенных поездок
              </p>
            </div>

            <div className="flex gap-3">
              {AVATAR_PRESETS.map(avatar => (
                <button
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.id)}
                  className={`size-12 rounded-2xl flex items-center justify-center transition-all border ${
                    selectedAvatar === avatar.id 
                      ? 'border-primary bg-primary/20' 
                      : 'border-outline-variant/10 bg-surface-container-low grayscale opacity-50 shadow-inner'
                  }`}
                  style={{ color: avatar.color }}
                >
                  <span className="material-symbols-outlined !text-2xl">{avatar.icon}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Personal data */}
          <section className="bg-surface-container-low/60 border border-outline-variant/10 rounded-3xl p-5 space-y-4 shadow-sm">
            <h2 className="font-['Manrope'] text-[10px] uppercase tracking-[0.3em] text-primary font-black opacity-80">Личные данные</h2>
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black text-on-surface-variant/40 ml-1 uppercase tracking-widest" htmlFor="firstName">Имя</label>
                <input 
                  className="w-full bg-surface-container-lowest border border-outline-variant/5 rounded-2xl h-14 px-5 text-white placeholder:text-on-surface-variant/20 focus:ring-1 focus:ring-primary/30 transition-all outline-none font-bold" 
                  id="firstName" 
                  placeholder="Иван" 
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black text-on-surface-variant/40 ml-1 uppercase tracking-widest" htmlFor="lastName">Фамилия</label>
                <input 
                  className="w-full bg-surface-container-lowest border border-outline-variant/5 rounded-2xl h-14 px-5 text-white placeholder:text-on-surface-variant/20 focus:ring-1 focus:ring-primary/30 transition-all outline-none font-bold" 
                  id="lastName" 
                  placeholder="Иванов" 
                  type="text" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black text-on-surface-variant/40 ml-1 uppercase tracking-widest" htmlFor="phone">Телефон</label>
                <input 
                  className="w-full bg-surface-container-lowest border border-outline-variant/5 rounded-2xl h-14 px-5 text-white placeholder:text-on-surface-variant/20 focus:ring-1 focus:ring-primary/30 transition-all outline-none font-bold tracking-wider" 
                  id="phone" 
                  placeholder="+7 (999) 000-00-00" 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Save button */}
      <div
        className="sticky bottom-0 w-full px-5 pt-6"
        style={{
          paddingBottom: 'calc(1.25rem + var(--sab))',
          background: 'linear-gradient(to top, var(--surface) 60%, transparent)',
        }}
      >
        <button
          onClick={handleSave}
          className="w-full h-14 rounded-full bg-primary text-black font-['Manrope'] font-black text-sm tracking-[0.2em] uppercase shadow-xl shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all"
        >
          Сохранить изменения
        </button>
      </div>
    </main>
  );
}
