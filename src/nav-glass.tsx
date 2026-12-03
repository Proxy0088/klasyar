import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { ArrowLeft, Menu01 } from '@untitledui/icons';
import { GlassButton } from './components/liquid-glass/glass-button';

const NAV_ITEMS = [
  { href: '#kit', label: 'ابزارها' },
  { href: '#packs', label: 'برای هر کلاس' },
  { href: '#how', label: 'روند کار' },
  { href: '#care', label: 'امکانات' },
  { href: '#visit', label: 'شروع کار' },
];

function GlassNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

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
    let travel = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (nav.classList.contains('is-open')) return;
      if (y < 80) {
        nav.classList.remove('is-hidden');
        travel = 0;
        return;
      }
      if (delta > 0) {
        travel = Math.max(0, travel) + delta;
        if (travel > 24) nav.classList.add('is-hidden');
      } else if (delta < 0) {
        travel = 0;
        nav.classList.remove('is-hidden');
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    };

    const onFocusIn = () => nav.classList.remove('is-hidden');

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    nav.addEventListener('focusin', onFocusIn);

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeyDown);
      nav.removeEventListener('focusin', onFocusIn);
    };
  }, []);

  return (
    <>
      <GlassButton asChild material="tinted" size="md" className="nav-logo">
        <a href="#opening">کلاس‌یار</a>
      </GlassButton>

      <nav id="nav-links" className="nav-links" aria-label="ناوبری اصلی">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <GlassButton asChild material="tinted" size="md" className="m-link-2">
                <a
                  href={item.href}
                  onClick={() => {
                    if (menuOpen) setMenuOpen(false);
                  }}
                >
                  {item.label}
                </a>
              </GlassButton>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav-end">
        <GlassButton asChild material="tinted" size="md" className="m-btn nav-cta">
          <a href="/dashboard.html#/login">
            <span className="m-btn__label">ثبت‌نام و ورود</span>
            <span className="m-btn__disc" aria-hidden="true">
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
            </span>
          </a>
        </GlassButton>

        <GlassButton
          material="tinted"
          size="md"
          className="m-round nav-menu"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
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
