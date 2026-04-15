'use client';

import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();

  return (
    <main className="min-h-dvh flex flex-col bg-surface">

      {/* Header */}
      <header className="app-header app-header-fixed bg-surface/95 backdrop-blur-md border-b border-outline-variant/10 sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3 w-full">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="text-primary hover:opacity-80 transition-opacity active:scale-95 duration-150"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <h1 className="font-['Manrope'] font-bold text-lg tracking-tight text-primary">Константин</h1>
              <span className="text-[10px] text-primary/60 uppercase tracking-[0.1em] font-bold">Активная поездка</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-primary hover:opacity-80 transition-opacity active:scale-95 duration-150">
              <span className="material-symbols-outlined">call</span>
            </button>
          </div>
        </div>
        <div className="bg-outline-variant/10 h-[1px] w-full"></div>
      </header>

      {/* Messages — scrollable area */}
      <div className="flex-1 overflow-y-auto scroll-touch pb-28">
        <div className="page-content px-4 py-6 flex flex-col gap-6">

          {/* Driver info */}
          <div className="flex items-center gap-5 p-4 rounded-xl bg-surface-container-low">
            <div className="relative">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Driver portrait"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPNNuUat1VUtaj26B_YIaqJ1pjl--WiFQrTm0UlthEDrMqK-UB67RaImiqLSZtT57pwJ7nC8XtFDIYEbhYEvMu-_B2S9-SUMR1dsulnKO-lYlQsdty-khBorYkpxFUBktXaldVCL7TSO9WtTH7kTT3mXk7I2ChkkPHjmSnTIt6GHFKywY0DhyEQK80N_-2MaOKie3WeeXrSTW7f3srzFmrUl_PXnkncMYBQ9pqxtWkVW_IFnV0ceMgC97aTbW3Cn6-hKCkIHD-qf4"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-surface shadow-[0_0_8px_rgba(255,180,168,0.6)]"></div>
            </div>
            <div>
              <p className="font-bold text-lg text-white">Toyota Camry</p>
              <p className="text-sm text-on-surface-variant/60 font-medium tracking-wide">A 777 MP 77</p>
            </div>
          </div>

          <div className="flex justify-center">
            <span className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold bg-surface-container-highest/30 px-3 py-1 rounded-full">Сегодня</span>
          </div>

          {/* Driver message */}
          <div className="flex flex-col items-start gap-1 max-w-[85%]">
            <div className="bg-surface-container-low text-on-surface p-4 rounded-t-2xl rounded-br-2xl rounded-bl-sm shadow-sm">
              <p className="text-[15px] leading-relaxed">Здравствуйте, я подъезжаю к вашему адресу</p>
            </div>
            <span className="text-[10px] text-on-surface/30 ml-1 font-medium">14:20</span>
          </div>

          {/* Passenger reply */}
          <div className="flex flex-col items-end gap-1 self-end max-w-[85%]">
            <div className="bg-gradient-to-br from-primary to-[#FF5540] text-black p-4 rounded-t-2xl rounded-bl-2xl rounded-br-sm shadow-lg">
              <p className="text-[15px] leading-relaxed font-semibold">Хорошо, я уже выхожу</p>
            </div>
            <div className="flex items-center gap-1 mr-1">
              <span className="text-[10px] text-on-surface/30 font-medium">14:22</span>
              <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>done_all</span>
            </div>
          </div>
        </div>
      </div>

      {/* Message input — sticky bottom */}
      <div
        className="desktop-cta-wrapper sticky bottom-0 w-full px-4 pb-6 pt-4"
        style={{ background: 'linear-gradient(to top, var(--surface) 70%, transparent)' }}
      >
        <div className="bg-surface-container-high rounded-full p-2 pl-6 flex items-center gap-3 shadow-2xl">
          <input
            className="bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface/30 w-full text-sm font-medium py-2 outline-none"
            placeholder="Сообщение..."
            type="text"
          />
          <button className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary to-[#FF5540] text-black rounded-full active:scale-90 transition-transform duration-200 shadow-lg flex-shrink-0">
            <span className="material-symbols-outlined ml-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
          </button>
        </div>
      </div>
    </main>
  );
}
