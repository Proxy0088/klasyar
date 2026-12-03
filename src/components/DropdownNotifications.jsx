import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell01 } from '@untitledui/icons';
import Transition from '../utils/Transition';

function DropdownNotifications({
  align
}) {

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const trigger = useRef(null);
  const dropdown = useRef(null);

  const unreadCount = notifications.filter((item) => !item.read).length;

  useEffect(() => {
    const handleNotify = (event) => {
      const detail = event?.detail;
      if (!detail) return;
      setNotifications((prev) => [
        {
          id: detail.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: detail.title ?? 'اعلان جدید',
          message: detail.message ?? '',
          time: detail.time ?? 'هم‌اکنون',
          to: detail.to ?? '#0',
          read: false,
        },
        ...prev,
      ]);
    };
    window.addEventListener('klasyar:notify', handleNotify);
    return () => window.removeEventListener('klasyar:notify', handleNotify);
  }, []);

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!dropdown.current) return;
      if (!dropdownOpen || dropdown.current.contains(target) || trigger.current.contains(target)) return;
      setDropdownOpen(false);
    };
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!dropdownOpen || keyCode !== 27) return;
      setDropdownOpen(false);
    };
    document.addEventListener('keydown', keyHandler);
    return () => document.removeEventListener('keydown', keyHandler);
  });

  return (
    <div className="relative inline-flex">
      <button
        ref={trigger}
        className={`relative w-8 h-8 flex items-center justify-center hover:bg-gray-100 lg:hover:bg-gray-200 dark:hover:bg-gray-700/50 dark:lg:hover:bg-gray-800 rounded-full transition-colors ${dropdownOpen ? 'bg-gray-200 dark:bg-gray-800' : ''}`}
        aria-haspopup="true"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        aria-expanded={dropdownOpen}
      >
        <span className="sr-only">اعلان‌ها</span>
        <Bell01 className="size-4 text-gray-500/80 dark:text-gray-400/80" aria-hidden="true" />
        <span className="t-badge" data-open={unreadCount > 0 ? 'true' : 'false'}>
          <span className="t-badge-dot bg-violet-500 text-white text-[10px] font-bold leading-none shadow-sm border-2 border-gray-100 dark:border-gray-900">
            {unreadCount > 9 ? '۹+' : unreadCount}
          </span>
        </span>
      </button>

      <Transition
        className={`origin-top-right z-10 absolute top-full -mr-48 sm:mr-0 min-w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700/60 py-1.5 rounded-lg shadow-lg overflow-hidden mt-1 ${align === 'right' ? 'right-0' : 'left-0'}`}
        show={dropdownOpen}
        enter="transition ease-out duration-200 transform"
        enterStart="opacity-0 -translate-y-2"
        enterEnd="opacity-100 translate-y-0"
        leave="transition ease-out duration-200"
        leaveStart="opacity-100"
        leaveEnd="opacity-0"
      >
        <div
          ref={dropdown}
          dir="rtl"
          onFocus={() => setDropdownOpen(true)}
          onBlur={() => setDropdownOpen(false)}
        >
          <div className="flex items-center justify-between text-xs font-semibold text-gray-400 dark:text-gray-500 pt-1.5 pb-2 px-4 border-b border-gray-100 dark:border-gray-700/60">
            <span>اعلان‌ها</span>
            {notifications.length > 0 && (
              <button
                type="button"
                className="text-[11px] font-medium text-violet-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                onClick={() => setNotifications([])}
              >
                پاک کردن همه
              </button>
            )}
          </div>
          {notifications.length === 0 ? (
            <div className="py-8 px-4 flex flex-col items-center justify-center text-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700/40 flex items-center justify-center text-gray-400 dark:text-gray-500">
                <Bell01 className="size-5" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                هیچ اعلانی وجود ندارد
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
                با ثبت پرسش جدید یا پاسخ معلم، اعلان آن اینجا نمایش داده می‌شود.
              </p>
            </div>
          ) : (
            <ul>
              {notifications.map((item) => (
                <li key={item.id} className="border-b border-gray-200 dark:border-gray-700/60 last:border-0">
                  <Link
                    className="block py-2.5 px-4 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-colors"
                    to={item.to}
                    onClick={() => {
                      setNotifications((prev) =>
                        prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
                      );
                      setDropdownOpen(false);
                    }}
                  >
                    <span className="block text-sm mb-1">
                      <span className="font-medium text-gray-800 dark:text-gray-100">{item.title}</span>
                      {item.message ? <span className="text-gray-600 dark:text-gray-300"> — {item.message}</span> : null}
                    </span>
                    <span className="block text-xs font-medium text-gray-400 dark:text-gray-500">{item.time}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Transition>
    </div>
  )
}

export default DropdownNotifications;