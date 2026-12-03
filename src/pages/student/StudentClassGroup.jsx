import React, { useState } from 'react';
import { SkeletonReveal } from '../../components/ui/SkeletonReveal';
import { GlassTabs } from '../../components/liquid-glass/glass-tabs';

const CLASS_GROUPS = [
  {
    id: 'g1',
    name: 'یازدهم ۱ — ریاضی ۲',
    teacher: 'استاد محمدی',
    code: 'K11-4281',
    membersCount: 28,
    notices: [
      { id: 1, title: 'آزمون میان‌ترم فصل مشتق', date: 'شنبه ۱۵ آذر', status: 'مهم' },
      { id: 2, title: 'تحویل تمرین سری سوم (۱۰ سؤال)', date: 'تا سه‌شنبه', status: 'تکلیف' },
    ],
    messages: [
      { id: 1, sender: 'استاد محمدی', role: 'معلم', time: '۱۰:۳۰', text: 'بچه‌ها فایل حل تشریحی تمرین‌های جلسه قبل توی گروه بارگذاری شد.' },
      { id: 2, sender: 'علی حسینی', role: 'هم‌کلاسی', time: '۱۰:۴۲', text: 'ممنون استاد! سؤال ۴ بخش زنجیره‌ای رو هم میشه بررسی کنیم؟' },
      { id: 3, sender: 'مریم کاظمی', role: 'هم‌کلاسی', time: '۱۱:۰۵', text: 'من راه‌حل سؤال ۴ رو با دستیار هوشمند چک کردم، الان می‌فرستم.' },
    ],
  },
  {
    id: 'g2',
    name: 'دوازدهم ۳ — فیزیک ۳',
    teacher: 'استاد کریمی',
    code: 'K12-9012',
    membersCount: 27,
    notices: [
      { id: 3, title: 'مرور فصل حرکت و دینامیک', date: 'چهارشنبه', status: 'اطلاعیه' },
    ],
    messages: [
      { id: 4, sender: 'استاد کریمی', role: 'معلم', time: 'دیروز', text: 'نمودارهای سرعت-زمان صفحه ۴۲ رو حتماً قبل از کلاس مرور کنید.' },
    ],
  },
  {
    id: 'g3',
    name: 'دهم ۲ — هندسه ۱',
    teacher: 'استاد احمدی',
    code: 'K10-7753',
    membersCount: 27,
    notices: [],
    messages: [
      { id: 5, sender: 'استاد احمدی', role: 'معلم', time: '۲ روز پیش', text: 'تکلیف قضیه تالس تا آخر هفته تمدید شد.' },
    ],
  },
];

function StudentClassGroup() {
  const [groups, setGroups] = useState(CLASS_GROUPS);
  const [activeId, setActiveId] = useState('g1');
  const [msgText, setMsgText] = useState('');

  const activeGroup = groups.find((g) => g.id === activeId) || groups[0];

  const handleSendGroupMessage = (e) => {
    e.preventDefault();
    const text = msgText.trim();
    if (!text) return;
    setGroups((prev) =>
      prev.map((g) =>
        g.id === activeGroup.id
          ? {
              ...g,
              messages: [
                ...g.messages,
                { id: Date.now(), sender: 'شما (سارا رضایی)', role: 'دانش‌آموز', time: 'الان', text },
              ],
            }
          : g
      )
    );
    setMsgText('');
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-100 dark:bg-gray-900">
      <main dir="rtl" className="grow px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">گروه کلاسی من</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">گفت‌وگو با هم‌کلاسی‌ها، اطلاعیه‌های معلم و پیگیری تکالیف</p>
          </div>
          <GlassTabs
            aria-label="انتخاب گروه کلاسی"
            value={activeGroup.id}
            onValueChange={setActiveId}
            size="md"
            options={groups.map((g) => ({ value: g.id, label: g.name }))}
          />
        </div>

        <SkeletonReveal delay={340}>
          <div key={activeGroup.id} className="t-page-enter grid grid-cols-12 gap-6">
          {/* Group Chat */}
          <section className="col-span-12 lg:col-span-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xs border border-gray-200/70 dark:border-gray-700/60 flex flex-col min-h-[480px]">
            <div className="px-5 py-4 border-b border-gray-200/70 dark:border-gray-700/60 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-800 dark:text-gray-100">{activeGroup.name}</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {activeGroup.teacher} · {activeGroup.membersCount} عضو · کد {activeGroup.code}
                </p>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
                گروه فعال
              </span>
            </div>

            <div className="flex-1 p-5 space-y-3 overflow-y-auto">
              {activeGroup.messages.map((m) => (
                <div key={m.id} className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-700/40 border border-gray-200/60 dark:border-gray-700/60">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">{m.sender}</span>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                          m.role === 'معلم'
                            ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                            : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-200'
                        }`}
                      >
                        {m.role}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">{m.time}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{m.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendGroupMessage} className="p-4 border-t border-gray-200/70 dark:border-gray-700/60 flex gap-2">
              <input
                type="text"
                value={msgText}
                onChange={(e) => setMsgText(e.target.value)}
                placeholder="پیام خود را در گروه کلاسی بنویسید..."
                className="flex-1 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2.5 text-sm text-gray-800 dark:text-gray-100 focus:border-violet-500 focus:ring-violet-500"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold transition cursor-pointer"
              >
                ارسال
              </button>
            </form>
          </section>

          {/* Class Notices & Info */}
          <aside className="col-span-12 lg:col-span-4 space-y-5">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xs border border-gray-200/70 dark:border-gray-700/60 p-5">
              <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-3">اطلاعیه‌ها و تکالیف</h3>
              {activeGroup.notices.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  فعلاً اطلاعیه یا تکلیف جدیدی برای این کلاس ثبت نشده است.
                </p>
              ) : (
                <div className="space-y-3">
                  {activeGroup.notices.map((n) => (
                    <div key={n.id} className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-700/40 border border-gray-200/60 dark:border-gray-700/50">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">{n.title}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium">
                          {n.status}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">موعد: {n.date}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
          </div>
        </SkeletonReveal>
      </main>
    </div>
  );
}

export default StudentClassGroup;
