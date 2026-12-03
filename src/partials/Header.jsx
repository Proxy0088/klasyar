import React, { useEffect, useRef, useState } from 'react';
import { Menu01, SearchLg } from '@untitledui/icons';
import liquidGL from 'liquid-gl';

import SearchModal from '../components/ModalSearch';
import Notifications from '../components/DropdownNotifications';
import UserMenu from '../components/DropdownProfile';
import ThemeToggle from '../components/ThemeToggle';
import { useThemeProvider } from '../utils/ThemeContext';

const TEACHER_LINKS = [
  { id: 'dashboard', label: 'داشبورد' },
  { id: 'classes', label: 'کلاس‌های من' },
  { id: 'board', label: 'تخته هوشمند' },
  { id: 'generator', label: 'نمونه‌سؤال‌ساز' },
  { id: 'market', label: 'بازار پرسش', badge: '5' },
];

const STUDENT_LINKS = [
  { id: 'ai', label: 'دستیار هوشمند AI' },
  { id: 'classes', label: 'گروه کلاسی', badge: '۳' },
  { id: 'qa', label: 'پرسش از معلم‌ها' },
  { id: 'planner', label: 'برنامه‌ریزی' },
];

function Header({ mode = 'teacher', activeTab, onTabChange }) {
  const { currentTheme } = useThemeProvider();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lensRef = useRef(null);
  const navRef = useRef(null);
  const pillRef = useRef(null);
  const hasMountedPillRef = useRef(false);

  const navLinks = mode === 'student' ? STUDENT_LINKS : TEACHER_LINKS;
  const currentTab = activeTab ?? navLinks[0].id;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentTab, mode]);

  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;

    const movePill = (animate) => {
      const activeEl = nav.querySelector('[data-active="true"]');
      if (!activeEl) {
        pill.style.opacity = '0';
        return;
      }
      pill.style.opacity = '1';
      if (!animate) {
        pill.style.transition = 'none';
      }
      pill.style.transform = `translateX(${activeEl.offsetLeft}px)`;
      pill.style.width = `${activeEl.offsetWidth}px`;
      if (!animate) {
        void pill.offsetHeight;
        pill.style.transition = '';
      }
    };

    movePill(hasMountedPillRef.current);
    hasMountedPillRef.current = true;

    const onResize = () => movePill(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [currentTab, mode]);

  useEffect(() => {
    let cancelled = false;
    let instance = null;
    let initTimer = null;

    const initGlass = () => {
      if (cancelled) return;
      const el = document.querySelector('.liquidGL-navbar');
      if (!el) return;

      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
        instance = null;
      }

      try {
        instance = liquidGL({
          engine: 'auto',
          snapshot: 'body',
          target: '.liquidGL-navbar',
          resolution: 2.0,
          refraction: 0.015,
          aberration: 0.006,
          bevelDepth: 0.08,
          bevelWidth: 0.14,
          frost: 2,
          shadow: true,
          specular: true,
          reveal: 'fade',
          tilt: false,
          tint:
            currentTheme === 'dark'
              ? 'rgba(15, 23, 42, 0.45)'
              : 'rgba(255, 255, 255, 0.38)',
        });
        lensRef.current = instance;
      } catch (err) {
        console.warn('liquidGL fallback active:', err);
      }
    };

    // Initialize liquidGL once per theme so tab switches never reload the navbar
    initTimer = window.setTimeout(initGlass, 650);

    return () => {
      cancelled = true;
      window.clearTimeout(initTimer);
      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
      }
      lensRef.current = null;
    };
  }, [currentTheme]);

  return (
    <header className="fixed top-3 inset-x-0 z-30 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-9xl mx-auto pointer-events-auto">
        <div className="liquidGL-navbar relative rounded-2xl border border-white/40 dark:border-white/15 bg-white/75 dark:bg-gray-900/75 backdrop-blur-xl shadow-lg px-4 sm:px-5">
          <div className="relative z-10 pointer-events-auto flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] h-16 gap-3">
            {/* Brand + Mobile toggle */}
            <div className="flex items-center gap-3 lg:justify-self-start">
              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-gray-700/60 transition"
                aria-expanded={mobileMenuOpen}
                aria-label="باز کردن منوی ناوبری"
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <Menu01 className="size-5" aria-hidden="true" />
              </button>

              <a href="/index.html" className="flex items-center gap-2.5 shrink-0">
                <svg className="fill-[#3754AA]" xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 32 32">
                  <path d="M31.956 14.8C31.372 6.92 25.08.628 17.2.044V5.76a9.04 9.04 0 0 0 9.04 9.04h5.716ZM14.8 26.24v5.716C6.92 31.372.63 25.08.044 17.2H5.76a9.04 9.04 0 0 1 9.04 9.04Zm11.44-9.04h5.716c-.584 7.88-6.876 14.172-14.756 14.756V26.24a9.04 9.04 0 0 1 9.04-9.04ZM.044 14.8C.63 6.92 6.92.628 14.8.044V5.76a9.04 9.04 0 0 1-9.04 9.04H.044Z" />
                </svg>
                <span className="font-bold text-base text-gray-800 dark:text-gray-100">کلاس‌یار</span>
              </a>
            </div>

            {/* Center Liquid Glass Navigation Links */}
            <nav ref={navRef} className="relative hidden lg:flex items-center justify-center gap-1 lg:justify-self-center" aria-label="ناوبری داشبورد">
              <span ref={pillRef} className="t-nav-pill" aria-hidden="true" />
              {navLinks.map((item) => {
                const active = item.id === currentTab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onTabChange?.(item.id)}
                    data-active={active ? 'true' : 'false'}
                    className={`relative z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span
                        className={`inline-flex items-center justify-center h-5 px-1.5 text-xs font-semibold rounded-md ${
                          active
                            ? 'bg-white/25 text-white'
                            : 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Utility Actions */}
            <div className="flex items-center space-x-2 lg:justify-self-end">
              <div>
                <button
                  className={`w-8 h-8 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 rounded-full ${searchModalOpen && 'bg-black/10 dark:bg-white/15'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchModalOpen(true);
                  }}
                  aria-controls="search-modal"
                >
                  <span className="sr-only">جستجو</span>
                  <SearchLg className="size-4 text-gray-600 dark:text-gray-300" aria-hidden="true" />
                </button>
                <SearchModal
                  id="search-modal"
                  searchId="search"
                  modalOpen={searchModalOpen}
                  setModalOpen={setSearchModalOpen}
                  mode={mode}
                  onTabChange={onTabChange}
                />
              </div>
              <Notifications align="right" />
              <ThemeToggle />
              <hr className="w-px h-6 bg-gray-300/60 dark:bg-gray-700/60 border-none" />
              <UserMenu align="right" />
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <nav className="relative z-10 pointer-events-auto lg:hidden pb-4 pt-2 border-t border-gray-200/60 dark:border-gray-700/60 flex flex-wrap gap-1.5" aria-label="ناوبری موبایل">
              {navLinks.map((item) => {
                const active = item.id === currentTab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onTabChange?.(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                      active
                        ? 'bg-violet-500 text-white'
                        : 'text-gray-700 dark:text-gray-200 bg-black/5 dark:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="inline-flex items-center justify-center h-4 px-1.5 text-[11px] font-semibold rounded bg-white/25">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
