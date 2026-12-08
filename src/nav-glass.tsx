import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { ArrowLeft, ArrowRight, Menu01 } from '@untitledui/icons';
import { GlassButton } from './components/liquid-glass/glass-button';
import { useLandingLang } from './utils/landingI18n';

const NAV_ITEMS = {
  fa: [
    { href: '#kit', label: 'ابزارها' },
    { href: '#packs', label: 'برای هر کلاس' },
    { href: '#how', label: 'روند کار' },
    { href: '#care', label: 'امکانات' },
    { href: '#visit', label: 'شروع کار' },
  ],
  en: [
    { href: '#kit', label: 'Tools' },
    { href: '#packs', label: 'For Every Class' },
    { href: '#how', label: 'How It Works' },
    { href: '#care', label: 'Features' },
    { href: '#visit', label: 'Get Started' },
  ],
};

function GlassNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useLandingLang();
  const langLabelRef = React.useRef<HTMLSpanElement>(null);

  const handleToggleLang = () => {
    const next = lang === 'fa' ? 'en' : 'fa';
    const el = langLabelRef.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setLang(next);
      return;
    }
    const dur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--text-swap-dur')) || 150;
    el.classList.add('is-exit');
    setLang(next);
    window.setTimeout(() => {
      el.classList.remove('is-exit');
      el.classList.add('is-enter-start');
      void el.offsetHeight;
      el.classList.remove('is-enter-start');
    }, dur);
  };

  useEffect(() => {
    const nav = document.getElementById('navigation');
    if (!nav) return;

    nav.classList.toggle('is-open', menuOpen);
    const motionKit = (window as unknown as { motionKit?: { wheel?: { stop: () => void; start: () => void } } }).motionKit;
    if (menuOpen) {
      motionKit?.wheel?.stop?.();
    } else {
      motionKit?.wheel?.start?.();
    }
  }, [menuOpen]);

  useEffect(() => {
    const nav = document.getElementById('navigation');
    if (!nav) return;

    let lastY = window.scrollY;
    let hidden = false;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (menuOpen || y < 80) {
        if (hidden) {
          hidden = false;
          nav.classList.remove('is-hidden');
        }
        lastY = y;
        return;
      }

      const delta = y - lastY;
      if (delta > 6 && !hidden) {
        hidden = true;
        nav.classList.add('is-hidden');
      } else if (delta < -6 && hidden) {
        hidden = false;
        nav.classList.remove('is-hidden');
      }
      lastY = y;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = NAV_ITEMS[lang];

  return (
    <>
      <GlassButton
        asChild
        material="clear"
        tint={0.78}
        blur={16}
        className="nav-logo text-[#333333] hover:text-[#3b82f6] transition-colors"
      >
        <a href="#opening">{lang === 'fa' ? 'کلاس‌یار' : 'Klasyar'}</a>
      </GlassButton>

      <nav id="nav-links" className="nav-links" aria-label={lang === 'fa' ? 'ناوبری اصلی' : 'Primary navigation'}>
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <GlassButton
                asChild
                material="clear"
                tint={0.78}
                blur={16}
                className="m-link-2"
                onClick={() => setMenuOpen(false)}
              >
                <a href={item.href}>{item.label}</a>
              </GlassButton>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav-end">
        <GlassButton
          type="button"
          material="clear"
          tint={0.78}
          blur={16}
          onClick={handleToggleLang}
          aria-label={lang === 'fa' ? 'Switch language to English' : 'تغییر زبان به فارسی'}
          title={lang === 'fa' ? 'English' : 'فارسی'}
          className="!min-h-[44px] !px-3.5 text-xs font-bold tracking-wide text-[#333333]"
        >
          <span ref={langLabelRef} className="t-text-swap">
            {lang === 'fa' ? 'EN' : 'فا'}
          </span>
        </GlassButton>

        <GlassButton
          asChild
          material="tinted"
          className="nav-cta !bg-[#3b82f6] !text-white"
        >
          <a href="/dashboard.html#/login">
            <span className="m-btn__label">{lang === 'fa' ? 'ورود به کلاس' : 'Enter Class'}</span>
            <span className="m-btn__disc" aria-hidden="true">
              {lang === 'fa' ? (
                <ArrowLeft className="size-[18px]" aria-hidden="true" />
              ) : (
                <ArrowRight className="size-[18px]" aria-hidden="true" />
              )}
            </span>
          </a>
        </GlassButton>

        <GlassButton
          material="clear"
          tint={0.78}
          blur={16}
          className="nav-menu"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label={menuOpen ? (lang === 'fa' ? 'بستن منو' : 'Close menu') : lang === 'fa' ? 'باز کردن منو' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <Menu01 className="size-5" aria-hidden="true" />
        </GlassButton>
      </div>
    </>
  );
}

const navRoot = document.getElementById('navigation');
if (navRoot) {
  ReactDOM.createRoot(navRoot).render(
    <React.StrictMode>
      <GlassNavbar />
    </React.StrictMode>
  );
}
