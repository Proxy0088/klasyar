import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShaderBackground } from '../components/ui/adisyon-shader';
import { GlassTabs } from '../components/liquid-glass/glass-tabs';
import { GlassButton } from '../components/liquid-glass/glass-button';

function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [errorText, setErrorText] = useState('');
  const [isError, setIsError] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [targetRole, setTargetRole] = useState(null);

  const inputWrapRef = useRef(null);
  const revertTimerRef = useRef(null);
  const shakeTimerRef = useRef(null);

  const resolveRole = (name) => {
    const trimmed = name.trim();
    if (trimmed.includes('معلم')) return 'teacher';
    if (trimmed.includes('دانش')) return 'student';
    return null;
  };

  const clearError = () => {
    if (revertTimerRef.current) {
      window.clearTimeout(revertTimerRef.current);
      revertTimerRef.current = null;
    }
    setIsError(false);
  };

  const triggerErrorShake = (msg) => {
    setErrorText(msg);
    setIsError(true);

    // Replay shake from a clean baseline
    setIsShaking(false);
    window.requestAnimationFrame(() => {
      if (inputWrapRef.current) {
        void inputWrapRef.current.offsetWidth;
      }
      setIsShaking(true);
    });

    if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = window.setTimeout(() => {
      setIsShaking(false);
    }, 300);

    if (revertTimerRef.current) window.clearTimeout(revertTimerRef.current);
    revertTimerRef.current = window.setTimeout(() => {
      revertTimerRef.current = null;
      setIsError(false);
    }, 3280);
  };

  useEffect(() => {
    return () => {
      if (revertTimerRef.current) window.clearTimeout(revertTimerRef.current);
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const role = resolveRole(username);
    if (!role) {
      triggerErrorShake('نام کاربری نامعتبر است؛ برای تست بنویسید «معلم» یا «دانش».');
      return;
    }

    clearError();
    setTargetRole(role);
    setLoading(true);

    localStorage.setItem(
      'klasyar_auth',
      JSON.stringify({
        role,
        username: username.trim(),
        fullName: fullName.trim() || (role === 'teacher' ? 'استاد محمدی' : 'سارا رضایی'),
      })
    );

    window.setTimeout(() => {
      navigate(role === 'teacher' ? '/' : '/student', { replace: true });
    }, 1100);
  };

  if (loading) {
    return (
      <div dir="rtl" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-950 px-4">
        <ShaderBackground className="absolute inset-0 pointer-events-none" />
        <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/70 dark:border-white/15 bg-white/85 dark:bg-gray-900/85 backdrop-blur-xl shadow-2xl p-8 text-center">
          <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-[#3754AA]/15 dark:bg-[#3754AA]/20 flex items-center justify-center relative">
            <svg className="fill-[#3754AA] animate-spin" xmlns="http://www.w3.org/2000/svg" width={34} height={34} viewBox="0 0 32 32">
              <path d="M31.956 14.8C31.372 6.92 25.08.628 17.2.044V5.76a9.04 9.04 0 0 0 9.04 9.04h5.716ZM14.8 26.24v5.716C6.92 31.372.63 25.08.044 17.2H5.76a9.04 9.04 0 0 1 9.04 9.04Zm11.44-9.04h5.716c-.584 7.88-6.876 14.172-14.756 14.756V26.24a9.04 9.04 0 0 1 9.04-9.04ZM.044 14.8C.63 6.92 6.92.628 14.8.044V5.76a9.04 9.04 0 0 1-9.04 9.04H.044Z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {targetRole === 'teacher' ? 'در حال ورود به داشبورد معلم...' : 'در حال آماده‌سازی دستیار هوشمند دانش‌آموز...'}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            لطفاً چند لحظه صبر کنید، فضای کلاس‌یار در حال بارگذاری است.
          </p>
          <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
            <div className="h-full bg-violet-500 rounded-full animate-pulse w-3/4 transition-all duration-700" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-950 px-4 py-10">
      <ShaderBackground className="absolute inset-0 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/70 dark:border-white/15 bg-white/85 dark:bg-gray-900/85 backdrop-blur-xl shadow-2xl p-6 sm:p-8">
        {/* Brand Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#3754AA] flex items-center justify-center shadow-md shadow-[#3754AA]/25">
              <svg className="fill-white" xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 32 32">
                <path d="M31.956 14.8C31.372 6.92 25.08.628 17.2.044V5.76a9.04 9.04 0 0 0 9.04 9.04h5.716ZM14.8 26.24v5.716C6.92 31.372.63 25.08.044 17.2H5.76a9.04 9.04 0 0 1 9.04 9.04Zm11.44-9.04h5.716c-.584 7.88-6.876 14.172-14.756 14.756V26.24a9.04 9.04 0 0 1 9.04-9.04ZM.044 14.8C.63 6.92 6.92.628 14.8.044V5.76a9.04 9.04 0 0 1-9.04 9.04H.044Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">کلاس‌یار</h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">همراه هوشمند تدریس و یادگیری</p>
            </div>
          </div>
          <a
            href="/index.html"
            className="text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400 transition"
          >
            بازگشت به خانه
          </a>
        </div>

        {/* Liquid Glass Tabs */}
        <div className="mb-6 flex justify-center">
          <GlassTabs
            aria-label="حالت ورود یا ثبت‌نام"
            value={mode}
            onValueChange={(next) => {
              setMode(next);
              clearError();
            }}
            size="lg"
            className="w-full justify-center [&>*]:flex-1"
            options={[
              { value: 'login', label: 'ورود به حساب' },
              { value: 'register', label: 'ثبت‌نام جدید' },
            ]}
          />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === 'register' && (
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-1.5">
                نام و نام خانوادگی
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثلاً: سارا رضایی"
                className="w-full rounded-xl border border-gray-200/90 dark:border-gray-700 bg-white/85 dark:bg-gray-800/85 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 focus:border-violet-500 focus:ring-violet-500"
              />
            </div>
          )}

          {/* Username with transitions.dev Error state shake */}
          <div className={`t-input-wrap ${isError ? 'is-error' : ''}`}>
            <label htmlFor="username" className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-1.5">
              نام کاربری
            </label>
            <div
              ref={inputWrapRef}
              className={`t-input rounded-xl border border-gray-200/90 dark:border-gray-700 bg-white/85 dark:bg-gray-800/85 ${
                isError ? 'is-error' : ''
              } ${isShaking ? 'is-shaking' : ''}`}
            >
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  clearError();
                }}
                placeholder="بنویسید: معلم یا دانش"
                className="w-full rounded-xl border-0 bg-transparent px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 focus:ring-0"
                aria-invalid={isError}
              />
            </div>
            <p className="t-error-msg mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
              {errorText || ' '}
            </p>

            <div className="mt-1 flex items-center justify-between gap-2 text-xs text-gray-600 dark:text-gray-400">
              <span>ورود سریع آزمایشی:</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setUsername('دانش');
                    clearError();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-violet-500/15 text-violet-700 dark:text-violet-300 hover:bg-violet-500/25 font-medium transition cursor-pointer"
                >
                  دانش (دانش‌آموز)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUsername('معلم');
                    clearError();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-gray-900/8 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-gray-900/15 font-medium transition cursor-pointer"
                >
                  معلم (پنل معلم)
                </button>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-1.5">
              رمز عبور
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-gray-200/90 dark:border-gray-700 bg-white/85 dark:bg-gray-800/85 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 focus:border-violet-500 focus:ring-violet-500"
            />
          </div>

          <GlassButton
            type="submit"
            material="tinted"
            size="lg"
            className="w-full bg-violet-500 text-white"
          >
            {mode === 'login' ? 'ورود' : 'ثبت‌نام و ورود'}
          </GlassButton>
        </form>
      </div>
    </div>
  );
}

export default Login;
