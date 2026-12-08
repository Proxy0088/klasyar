import React, { useEffect, useRef, useState } from 'react';
import { Plus } from '@untitledui/icons';
import { Pencil, FileText, Check, X } from 'lucide-react';
import { GlassActionButton } from '../../components/liquid-glass/glass-action-button';
import { GlassSelect } from '../../components/liquid-glass/glass-select';
import { Checkbox } from '../../components/liquid-glass/controls/Checkbox';
import { useThemeProvider } from '../../utils/ThemeContext';
import { SkeletonReveal } from '../../components/ui/SkeletonReveal';
import { RadialProgress } from '../../components/ui/radial-progress';

const WEEK_DAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];
const STORAGE_KEY = 'klasyar-student-planner-v2';

const INITIAL_TASKS_BY_DAY = {
  'شنبه': [
    { id: 1, title: 'حل ۵ تمرین مشتق زنجیره‌ای', description: 'تمرین‌های صفحه ۴۲ کتاب درسی با بررسی نکات مشتق توابع مرکب', subject: 'ریاضی ۲', time: '۱۶:۰۰ - ۱۷:۰۰', done: true },
    { id: 2, title: 'مرور خلاصه حرکت با شتاب ثابت', description: '', subject: 'فیزیک ۳', time: '۱۷:۳۰ - ۱۸:۳۰', done: false },
    { id: 3, title: 'آزمونک ۱۰ سؤالی شیمی آلی با AI', description: '', subject: 'شیمی', time: '۱۹:۰۰ - ۱۹:۴۵', done: false },
  ],
  'یکشنبه': [
    { id: 101, title: 'مطالعه فصل ساختار اتم', description: 'مرور آرایش الکترونی و رسم شکل مدارها', subject: 'شیمی', time: '۱۶:۳۰ - ۱۷:۳۰', done: false },
    { id: 102, title: 'حل تمرین‌های هندسه تحلیلی', description: '', subject: 'هندسه ۱', time: '۱۸:۰۰ - ۱۹:۰۰', done: false },
  ],
  'دوشنبه': [
    { id: 201, title: 'مرور نکات کاربرد مشتق', description: '', subject: 'ریاضی ۲', time: '۱۷:۰۰ - ۱۸:۰۰', done: false },
  ],
  'سه‌شنبه': [
    { id: 301, title: 'تمرین تست‌های دینامیک', description: '', subject: 'فیزیک ۳', time: '۱۶:۰۰ - ۱۷:۱۵', done: false },
  ],
  'چهارشنبه': [
    { id: 401, title: 'تحلیل اشتباهات آزمونک هفته', description: '', subject: 'ریاضی ۲', time: '۱۷:۳۰ - ۱۸:۳۰', done: false },
  ],
  'پنج‌شنبه': [],
  'جمعه': [],
};

const SUBJECT_OPTIONS = [
  { value: 'ریاضی ۲', label: 'ریاضی ۲' },
  { value: 'فیزیک ۳', label: 'فیزیک ۳' },
  { value: 'شیمی', label: 'شیمی' },
  { value: 'هندسه ۱', label: 'هندسه ۱' },
];

const WEEK_SCHEDULE = [
  { day: 'شنبه', items: ['ریاضی ۲ (مشتق)', 'فیزیک ۳ (دینامیک)'] },
  { day: 'یکشنبه', items: ['شیمی (ساختار اتم)', 'هندسه ۱'] },
  { day: 'دوشنبه', items: ['ریاضی ۲ (مرور)', 'زبان انگلیسی'] },
  { day: 'سه‌شنبه', items: ['فیزیک ۳ (تمرین)', 'آزمونک هفتگی'] },
  { day: 'چهارشنبه', items: ['تحلیل اشتباهات', 'رفع اشکال با معلم'] },
];

function loadTasksByDay() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const merged = { ...INITIAL_TASKS_BY_DAY };
        for (const day of WEEK_DAYS) {
          if (Array.isArray(parsed[day])) merged[day] = parsed[day];
        }
        return merged;
      }
    }
  } catch {}
  return INITIAL_TASKS_BY_DAY;
}

function StudentPlanner() {
  const { currentTheme } = useThemeProvider();
  const [selectedDay, setSelectedDay] = useState('شنبه');
  const [tasksByDay, setTasksByDay] = useState(loadTasksByDay);
  const [newTask, setNewTask] = useState('');
  const [newSubject, setNewSubject] = useState('ریاضی ۲');
  const [taskError, setTaskError] = useState(false);
  const [taskShaking, setTaskShaking] = useState(false);
  const [editingField, setEditingField] = useState(null); // { id: number, field: 'title' | 'description' }
  const [draftValue, setDraftValue] = useState('');
  const listRef = useRef(null);
  const taskWrapRef = useRef(null);
  const shakeTimerRef = useRef(null);
  const selectedDayRef = useRef(selectedDay);
  selectedDayRef.current = selectedDay;

  const tasks = tasksByDay[selectedDay] || [];

  const setTasksForDay = (day, updater) => {
    setTasksByDay((prev) => {
      const currentList = prev[day] || [];
      const nextList = typeof updater === 'function' ? updater(currentList) : updater;
      return { ...prev, [day]: nextList };
    });
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksByDay));
    } catch {}
  }, [tasksByDay]);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    let drag = null;
    let pending = null;

    const slot = () => {
      if (!list.children[0]) return 0;
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      return list.children[0].getBoundingClientRect().height + gap;
    };

    const ms = (name, fb) => {
      const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
      return Number.isFinite(v) ? v : fb;
    };

    const onPointerDown = (e) => {
      if (e.target.closest('input, button, a, [role="checkbox"], [data-no-drag]')) return;
      const item = e.target.closest('.t-reorder-item');
      if (!item || e.button !== 0) return;

      if (pending) {
        clearTimeout(pending.timer);
        pending.run();
      }
      const rows = Array.from(list.children);
      drag = {
        item,
        rows,
        from: rows.indexOf(item),
        to: rows.indexOf(item),
        startY: e.clientY,
        step: slot(),
      };
      try {
        item.setPointerCapture(e.pointerId);
      } catch {}
      item.classList.add('is-dragging');
      item.style.setProperty('--dy', '0px');
    };

    const onPointerMove = (e) => {
      if (!drag || !drag.step) return;
      const dy = e.clientY - drag.startY;
      drag.item.style.setProperty('--dy', dy + 'px');

      const to = Math.max(0, Math.min(drag.rows.length - 1, drag.from + Math.round(dy / drag.step)));
      if (to === drag.to) return;
      drag.to = to;

      drag.rows.forEach((row, i) => {
        if (row === drag.item) return;
        let shift = 0;
        if (drag.from < to && i > drag.from && i <= to) shift = -drag.step;
        if (drag.from > to && i >= to && i < drag.from) shift = drag.step;
        row.style.transform = `translateY(${shift}px)`;
      });
    };

    const end = () => {
      if (!drag) return;
      const d = drag;
      drag = null;
      d.item.classList.remove('is-dragging');
      d.item.style.setProperty('--rest', (d.to - d.from) * d.step + 'px');
      d.item.classList.add('is-settling');

      const run = () => {
        if (!pending) return;
        pending = null;
        d.rows.forEach((row) => {
          row.style.transition = 'none';
          row.style.transform = '';
          row.style.removeProperty('--dy');
          row.style.removeProperty('--rest');
        });
        d.item.classList.remove('is-settling');
        void list.offsetHeight;
        d.rows.forEach((row) => {
          row.style.transition = '';
        });

        if (d.from !== d.to) {
          const day = selectedDayRef.current;
          setTasksForDay(day, (prev) => {
            const next = [...prev];
            const [moved] = next.splice(d.from, 1);
            next.splice(d.to, 0, moved);
            return next;
          });
        }
      };
      pending = { run, timer: setTimeout(run, ms('--reorder-drop', 260)) };
    };

    list.addEventListener('pointerdown', onPointerDown);
    list.addEventListener('pointermove', onPointerMove);
    list.addEventListener('pointerup', end);
    list.addEventListener('pointercancel', end);

    return () => {
      if (pending) clearTimeout(pending.timer);
      list.removeEventListener('pointerdown', onPointerDown);
      list.removeEventListener('pointermove', onPointerMove);
      list.removeEventListener('pointerup', end);
      list.removeEventListener('pointercancel', end);
    };
  }, []);

  const toggleTask = (id) => {
    setTasksForDay(selectedDay, (prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const startEditingField = (task, field) => {
    setEditingField({ id: task.id, field });
    setDraftValue(field === 'title' ? task.title : task.description || '');
  };

  const saveEditingField = (id, field) => {
    const trimmed = draftValue.trim();
    if (field === 'title' && !trimmed) return;
    setTasksForDay(selectedDay, (prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: trimmed } : t))
    );
    setEditingField(null);
    setDraftValue('');
  };

  const cancelEditingField = () => {
    setEditingField(null);
    setDraftValue('');
  };

  const triggerTaskError = () => {
    setTaskError(true);
    setTaskShaking(false);
    window.requestAnimationFrame(() => {
      if (taskWrapRef.current) void taskWrapRef.current.offsetWidth;
      setTaskShaking(true);
    });
    if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = window.setTimeout(() => {
      setTaskShaking(false);
    }, 300);
  };

  const addTask = async () => {
    if (!newTask.trim()) {
      triggerTaskError();
      throw new Error('نمیشه خالی باشه');
    }
    setTaskError(false);
    await new Promise((resolve) => setTimeout(resolve, 220));
    setTasksForDay(selectedDay, (prev) => [
      ...prev,
      { id: Date.now(), title: newTask.trim(), description: '', subject: newSubject, time: 'برنامه جدید', done: false },
    ]);
    setNewTask('');
  };

  const doneCount = tasks.filter((t) => t.done).length;
  const progressPercent = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;
  const ringColor = currentTheme === 'dark' ? '#60a5fa' : '#3b82f6';
  const ringTrackColor = currentTheme === 'dark' ? '#1e293b' : '#dbeafe';

  return (
    <div className="flex-1 flex flex-col bg-gray-100 dark:bg-gray-900">
      <main dir="rtl" className="grow px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">برنامه‌ریزی و اهداف مطالعه</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">مدیریت زمان مطالعه، کارهای روزانه (قابل جابه‌جایی با کشیدن) و آمادگی آزمون‌ها</p>
        </div>

        {/* Summary Stats */}
        <SkeletonReveal delay={280}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200/70 dark:border-gray-700/60 shadow-xs">
            <div className="text-xs text-gray-500 dark:text-gray-400">پیشرفت برنامه امروز</div>
            <div className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-1">
              {doneCount} از {tasks.length} مورد
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200/70 dark:border-gray-700/60 shadow-xs">
            <div className="text-xs text-gray-500 dark:text-gray-400">ساعت مطالعه این هفته</div>
            <div className="text-2xl font-bold text-violet-600 dark:text-violet-400 mt-1">۱۴.۵ ساعت</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200/70 dark:border-gray-700/60 shadow-xs">
            <div className="text-xs text-gray-500 dark:text-gray-400">آزمون پیش‌رو</div>
            <div className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-1">شنبه · ریاضی ۲</div>
          </div>
          </div>
        </SkeletonReveal>

        <SkeletonReveal delay={400}>
          <div className="grid grid-cols-12 gap-6">
          {/* Daily Tasks with transitions.dev To-do reorder */}
          <section className="col-span-12 lg:col-span-7 bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200/70 dark:border-gray-700/60 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800 dark:text-gray-100">کارهای {selectedDay}</h2>
              <span className="text-xs text-gray-400">برای مرتب‌سازی بکشید</span>
            </div>

            {/* Weekly Day-by-Day Selector */}
            <div
              role="tablist"
              aria-label="برنامه‌ریزی هفتگی روزهای هفته"
              className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4 border-b border-gray-200/70 dark:border-gray-700/60"
            >
              {WEEK_DAYS.map((day) => {
                const dayTasks = tasksByDay[day] || [];
                const isActive = selectedDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedDay(day);
                      setEditingField(null);
                      setTaskError(false);
                    }}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-violet-500 text-white shadow-xs'
                        : 'bg-gray-100 dark:bg-gray-700/60 text-gray-600 dark:text-gray-300 hover:bg-gray-200/80 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span>{day}</span>
                    {dayTasks.length > 0 && (
                      <span
                        className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-300'
                        }`}
                      >
                        {dayTasks.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                addTask().catch(() => {});
              }}
              noValidate
              className="flex flex-wrap items-start gap-2.5 mb-5"
            >
              <div className={`flex-1 min-w-[180px] t-input-wrap ${taskError ? 'is-error' : ''}`}>
                <div
                  ref={taskWrapRef}
                  className={`t-input rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 ${
                    taskError ? 'is-error' : ''
                  } ${taskShaking ? 'is-shaking' : ''}`}
                >
                  <input
                    type="text"
                    value={newTask}
                    onChange={(e) => {
                      setNewTask(e.target.value);
                      if (taskError) setTaskError(false);
                    }}
                    placeholder={`افزودن برنامه مطالعه برای ${selectedDay}...`}
                    aria-invalid={taskError}
                    className="w-full h-10 rounded-full border-0 bg-transparent px-4 text-sm text-gray-800 dark:text-gray-100 focus:ring-0"
                  />
                </div>
                {taskError && (
                  <p className="t-error-msg mt-1.5 px-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                    نمیشه خالی باشه
                  </p>
                )}
              </div>
              <GlassSelect
                label=""
                value={newSubject}
                onValueChange={(val) => val && setNewSubject(val)}
                options={SUBJECT_OPTIONS}
                className="w-36"
              />
              <span dir="ltr" className="inline-flex shrink-0">
                <GlassActionButton
                  aria-label="افزودن"
                  material="tinted"
                  size="md"
                  onAction={addTask}
                  pendingLabel={<span dir="rtl">در حال ثبت</span>}
                  successLabel={<span dir="rtl">اضافه شد</span>}
                  resetAfter={900}
                  icon={<Plus className="size-4" />}
                  className="bg-violet-500 text-white text-sm"
                >
                  <span dir="rtl">افزودن</span>
                </GlassActionButton>
              </span>
            </form>

            <ul ref={listRef} className="t-reorder">
              {tasks.length === 0 ? (
                <li className="text-center py-8 px-4 rounded-xl border border-dashed border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400">
                  برای {selectedDay} هنوز برنامه‌ای ثبت نشده است. از کادر بالا اولین برنامه را اضافه کنید.
                </li>
              ) : (
                tasks.map((t) => {
                  const isEditingTitle = editingField?.id === t.id && editingField?.field === 'title';
                  const isEditingDesc = editingField?.id === t.id && editingField?.field === 'description';
                  return (
                    <li
                      key={t.id}
                      className={`t-reorder-item flex items-start justify-between gap-3 p-3.5 rounded-xl border transition ${
                        t.done
                          ? 'bg-violet-500/8 border-violet-500/25 opacity-80'
                          : 'bg-gray-50 dark:bg-gray-700/40 border-gray-200/60 dark:border-gray-700/60'
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div data-no-drag className="pt-0.5">
                          <Checkbox
                            label=""
                            checked={t.done}
                            onChange={() => toggleTask(t.id)}
                            color="#3d4551"
                            size="md"
                            theme={currentTheme === 'dark' ? 'dark' : 'light'}
                          />
                        </div>
                        <div dir="rtl" className="flex-1 min-w-0 text-right">
                          {isEditingTitle ? (
                            <div data-no-drag className="flex items-center gap-1.5">
                              <input
                                type="text"
                                dir="rtl"
                                autoFocus
                                value={draftValue}
                                onChange={(e) => setDraftValue(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    saveEditingField(t.id, 'title');
                                  } else if (e.key === 'Escape') {
                                    e.preventDefault();
                                    cancelEditingField();
                                  }
                                }}
                                placeholder="عنوان جدید کار..."
                                className="flex-1 min-w-0 h-8 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-2.5 text-sm text-right text-gray-800 dark:text-gray-100 focus:border-violet-500 focus:ring-0"
                              />
                              <button
                                type="button"
                                onClick={() => saveEditingField(t.id, 'title')}
                                aria-label="ذخیره عنوان"
                                className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-violet-500 text-white hover:bg-violet-600 transition cursor-pointer"
                              >
                                <Check className="size-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={cancelEditingField}
                                aria-label="انصراف"
                                className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition cursor-pointer"
                              >
                                <X className="size-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className={`text-sm font-medium ${t.done ? 'line-through text-gray-400' : 'text-gray-800 dark:text-gray-100'}`}>
                              {t.title}
                            </div>
                          )}

                          {isEditingDesc ? (
                            <div data-no-drag className="mt-2 flex items-start gap-1.5">
                              <textarea
                                rows={3}
                                dir="rtl"
                                autoFocus
                                value={draftValue}
                                onChange={(e) => setDraftValue(e.target.value)}
                                onKeyDown={(e) => {
                                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                                    e.preventDefault();
                                    saveEditingField(t.id, 'description');
                                  } else if (e.key === 'Escape') {
                                    e.preventDefault();
                                    cancelEditingField();
                                  }
                                }}
                                placeholder="توضیحات این کار را بنویسید... (برای خط جدید Enter بزنید)"
                                className="flex-1 min-w-0 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-2.5 py-1.5 text-xs text-right text-gray-800 dark:text-gray-100 leading-relaxed resize-y focus:border-violet-500 focus:ring-0"
                              />
                              <div className="flex flex-col gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => saveEditingField(t.id, 'description')}
                                  aria-label="ذخیره توضیحات"
                                  title="ذخیره (Ctrl+Enter)"
                                  className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-violet-500 text-white hover:bg-violet-600 transition cursor-pointer"
                                >
                                  <Check className="size-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={cancelEditingField}
                                  aria-label="انصراف"
                                  title="انصراف (Esc)"
                                  className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition cursor-pointer"
                                >
                                  <X className="size-3.5" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            t.description && (
                              <p dir="rtl" className="mt-1 text-xs text-right text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line break-words">
                                {t.description}
                              </p>
                            )
                          )}

                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t.subject} · {t.time}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0" data-no-drag>
                        <button
                          type="button"
                          onClick={() => (isEditingTitle ? cancelEditingField() : startEditingField(t, 'title'))}
                          aria-label="ویرایش عنوان"
                          title="ویرایش عنوان کار"
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg transition cursor-pointer ${
                            isEditingTitle
                              ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                              : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/60 dark:hover:bg-gray-600/50'
                          }`}
                        >
                          <Pencil className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => (isEditingDesc ? cancelEditingField() : startEditingField(t, 'description'))}
                          aria-label="افزودن یا ویرایش توضیحات"
                          title="افزودن یا ویرایش توضیحات"
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg transition cursor-pointer ${
                            isEditingDesc || t.description
                              ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                              : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/60 dark:hover:bg-gray-600/50'
                          }`}
                        >
                          <FileText className="size-3.5" />
                        </button>
                        <span className="text-gray-400 dark:text-gray-500 text-sm select-none px-1 cursor-grab" aria-hidden="true">⋮⋮</span>
                      </div>
                    </li>
                  );
                })
              )}
            </ul>
          </section>

          {/* Right Column: Radial Progress + Weekly Schedule */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200/70 dark:border-gray-700/60 shadow-xs flex flex-col items-center text-center">
              <div className="w-full flex items-center justify-between mb-3">
                <h2 className="font-bold text-gray-800 dark:text-gray-100">پیشرفت در کارهای امروز</h2>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20">
                  {doneCount} از {tasks.length} انجام‌شده
                </span>
              </div>
              <div className="py-2">
                <RadialProgress
                  value={progressPercent}
                  size={172}
                  strokeWidth={12}
                  ticks={48}
                  suffix="%"
                  label="تکمیل برنامه"
                  ariaLabel="درصد پیشرفت کارهای امروز"
                  color={ringColor}
                  trackColor={ringTrackColor}
                  duration={0.65}
                  inView={false}
                  className="text-[#3754aa] dark:text-[#60a5fa]"
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                {progressPercent === 100
                  ? 'عالی! تمام کارهای امروزت رو با موفقیت انجام دادی.'
                  : `${tasks.length - doneCount} مورد باقی‌مانده تا تکمیل برنامه امروز`}
              </p>
            </section>

            {/* Weekly Schedule */}
            <section className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200/70 dark:border-gray-700/60 shadow-xs">
              <h2 className="font-bold text-gray-800 dark:text-gray-100 mb-4">برنامه هفتگی پیشنهادی</h2>
              <div className="space-y-3">
                {WEEK_SCHEDULE.map((row) => (
                  <div key={row.day} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-700/40 border border-gray-200/60 dark:border-gray-700/50">
                    <div className="text-xs font-bold text-violet-600 dark:text-violet-300 mb-1.5">{row.day}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {row.items.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200/70 dark:border-gray-600/50"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
          </div>
        </SkeletonReveal>
      </main>
    </div>
  );
}

export default StudentPlanner;
