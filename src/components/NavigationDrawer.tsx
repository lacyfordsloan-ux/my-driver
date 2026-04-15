'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export const NavigationDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const [role, setRole] = useState<'passenger' | 'driver' | null>(null);

  // Sync state with localStorage
  useEffect(() => {
    const sync = () => {
      const registered = localStorage.getItem('user-registered') === 'true';
      setIsRegistered(registered);
      
      const savedRole = localStorage.getItem('app-role') as 'passenger' | 'driver';
      setRole(savedRole || 'passenger');
    };
    
    sync();
    window.addEventListener('storage', sync);
    const interval = setInterval(sync, 500); // Fast interval for cross-page role selection
    
    return () => {
      window.removeEventListener('storage', sync);
      clearInterval(interval);
    };
  }, []);

  // Detect desktop vs mobile
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Close drawer on path change (mobile only)
  useEffect(() => {
    if (!isDesktop) setIsOpen(false);
  }, [pathname, isDesktop]);

  // Listen for custom toggle event (mobile menu button)
  useEffect(() => {
    const handleToggle = () => {
      if (!isDesktop) setIsOpen(prev => !prev);
    };
    window.addEventListener('toggle-nav-drawer', handleToggle);
    return () => window.removeEventListener('toggle-nav-drawer', handleToggle);
  }, [isDesktop]);

  // Hide drawer entirely if not registered, on splash screen, or on role selection screen
  if (!isRegistered || pathname === '/' || pathname === '/role-selection') return null;

  const navItems = role === 'driver' 
    ? [
        { icon: 'person', label: 'Профиль', href: '/profile-settings' },
        { icon: 'assignment', label: 'Анкета', href: '/driver/questionnaire' },
        { icon: 'payments', label: 'Подписка', href: '/driver/subscription' },
        { icon: 'history', label: 'История', href: '/history' },
        { icon: 'settings', label: 'Настройки', href: '/settings' },
        { icon: 'cached', label: 'Сменить роль', href: '/role-selection' },
      ]
    : [
        { icon: 'person', label: 'Профиль', href: '/profile-settings' },
        { icon: 'history', label: 'История', href: '/history' },
        { icon: 'settings', label: 'Настройки', href: '/settings' },
        { icon: 'cached', label: 'Сменить роль', href: '/role-selection' },
      ];

  // ── Desktop static sidebar ──
  if (isDesktop) {
    return (
      <aside style={{
        width: '260px',
        minWidth: '260px',
        height: '100vh',
        position: 'sticky',
        top: 0,
        background: 'var(--surface, #131313)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
        padding: '2rem 1.25rem',
        overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '2.5rem' }}>
          <div style={{
            width: '3rem', height: '3rem', borderRadius: '1rem',
            background: 'rgba(255,180,168,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#FFB4A8',
            border: '1px solid rgba(255,180,168,0.15)',
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: '1.75rem' }}>account_circle</span>
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-manrope, sans-serif)', fontWeight: 700, fontSize: '1.125rem', color: '#fff', margin: 0 }}>
              Мой Водитель
            </h3>
            <p style={{ fontSize: '0.575rem', color: '#FFB4A8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.3em', margin: 0 }}>
              Premium Service
            </p>
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.875rem',
                  padding: '0.875rem 1rem',
                  borderRadius: '0.875rem',
                  border: active ? '1px solid rgba(255,180,168,0.2)' : '1px solid transparent',
                  background: active ? 'rgba(255,180,168,0.1)' : 'transparent',
                  color: active ? '#FFB4A8' : 'rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                  WebkitTapHighlightColor: 'transparent',
                }}
                onMouseEnter={e => {
                  if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)';
                }}
                onMouseLeave={e => {
                  if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                <span style={{ fontFamily: 'var(--font-manrope, sans-serif)', fontWeight: 600, fontSize: '0.875rem' }}>
                  {item.label}
                </span>
                {active && (
                  <span style={{
                    marginLeft: 'auto', width: '6px', height: '6px',
                    borderRadius: '50%', background: '#FFB4A8',
                    boxShadow: '0 0 8px rgba(255,180,168,0.5)', flexShrink: 0,
                  }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button
            onClick={() => {
              localStorage.removeItem('user-registered');
              localStorage.removeItem('app-role');
              // Optionally keep user-data for "log back in" as requested later
              window.location.href = '/';
            }}
            style={{
              width: '100%', padding: '0.875rem 1rem',
              display: 'flex', alignItems: 'center', gap: '0.875rem',
              color: 'rgba(255,80,80,0.5)',
              background: 'transparent', border: 'none',
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
              transition: 'color 0.15s ease',
              borderRadius: '0.875rem',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,80,80,0.8)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,80,80,0.5)'; }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>logout</span>
            <span style={{ fontFamily: 'var(--font-manrope, sans-serif)', fontWeight: 600, fontSize: '0.875rem' }}>
              Выйти
            </span>
          </button>
        </div>
      </aside>
    );
  }

  // ── Mobile sliding drawer ──
  if (pathname === '/') return null;
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 60,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 0.25s ease',
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: '80%',
          maxWidth: '320px',
          background: 'var(--surface, #131313)',
          zIndex: 70,
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          willChange: 'transform',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
          <div style={{
            width: '3rem', height: '3rem', borderRadius: '1rem',
            background: 'rgba(255,180,168,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#FFB4A8',
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: '1.75rem' }}>account_circle</span>
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-manrope, sans-serif)', fontWeight: 700, fontSize: '1.25rem', color: '#fff', margin: 0 }}>
              Мой Водитель
            </h3>
            <p style={{ fontSize: '0.625rem', color: '#FFB4A8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.3em', margin: 0 }}>
              Premium Service
            </p>
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem',
                  borderRadius: '1rem',
                  border: active ? '1px solid rgba(255,180,168,0.2)' : '1px solid transparent',
                  background: active ? 'rgba(255,180,168,0.1)' : 'transparent',
                  color: active ? '#FFB4A8' : 'rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span style={{ fontFamily: 'var(--font-manrope, sans-serif)', fontWeight: 600, fontSize: '0.875rem' }}>
                  {item.label}
                </span>
                {active && (
                  <span style={{
                    marginLeft: 'auto', width: '6px', height: '6px',
                    borderRadius: '50%', background: '#FFB4A8',
                    boxShadow: '0 0 8px rgba(255,180,168,0.5)'
                  }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <button
            onClick={() => {
              localStorage.removeItem('user-registered');
              localStorage.removeItem('app-role');
              window.location.href = '/';
            }}
            style={{
              width: '100%', padding: '1rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
              color: 'rgba(255,80,80,0.5)',
              background: 'transparent', border: 'none',
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
              transition: 'color 0.15s ease',
            }}
          >
            <span className="material-symbols-outlined">logout</span>
            <span style={{ fontFamily: 'var(--font-manrope, sans-serif)', fontWeight: 600, fontSize: '0.875rem' }}>
              Выйти
            </span>
          </button>
        </div>
      </div>
    </>
  );
};
