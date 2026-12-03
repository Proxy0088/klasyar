import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Calendar as CalendarIcon, HelpCircle, CheckCircle } from '@untitledui/icons';
import { Sparkles, X, RotateCcw, MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { GlassSelect } from '../../components/liquid-glass/glass-select';
import { GlassTabs } from '../../components/liquid-glass/glass-tabs';
import { GlassActionButton } from '../../components/liquid-glass/glass-action-button';
import { GlassButton } from '../../components/liquid-glass/glass-button';
import { GlassCard } from '../../components/liquid-glass/glass-card';
import { GlassSearch } from '../../components/liquid-glass/glass-search';
import {
  GlassMenu,
  GlassMenuTrigger,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
} from '../../components/liquid-glass/glass-menu';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogTitle,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogClose,
} from '../../components/liquid-glass/glass-dialog';
import { SkeletonReveal } from '../../components/ui/SkeletonReveal';
import { Calendar } from '../../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/popover';

const STORAGE_KEY = 'klasyar-student-questions-v1';

const GRADE_OPTIONS = [
  { value: 'دهم', label: 'پایه دهم' },
  { value: 'یازدهم', label: 'پایه یازدهم' },
  { value: 'دوازدهم', label: 'پایه دوازدهم' },
];

const SUBJECTS = ['همه', 'ریاضی ۲', 'فیزیک ۳', 'شیمی', 'هندسه ۱', 'زیست‌شناسی'];
const SUBJECT_FILTER_OPTIONS = [...SUBJECTS].reverse().map((s) => ({ value: s, label: s }));
const SUBJECT_OPTIONS = SUBJECTS.filter((s) => s !== 'همه').map((s) => ({ value: s, label: s }));

// Site brand blue (#3754AA) for the newest question
const BRAND_NEWEST_PALETTE = {
  card: 'bg-[#3754AA]/[0.07] dark:bg-[#3754AA]/20 border-[#3754AA]/30 dark:border-[#6A86DF]/35',
  badge: 'bg-[#3754AA]/12 text-[#2B438C] dark:text-[#A9BDF5] border-[#3754AA]/25 dark:border-[#6A86DF]/30',
  grade: 'bg-white/85 dark:bg-[#1E2A4D]/70 text-[#2B438C] dark:text-[#C4D3FA] border-[#3754AA]/20 dark:border-[#6A86DF]/25',
  accentBar: 'bg-[#3754AA]',
};

// Calm, muted sage green (non-neon, editorial) for answered questions
const ANSWERED_SAGE_PALETTE = {
  card: 'bg-[#F1F6F3] dark:bg-[#15241E]/85 border-[#C7DDD2] dark:border-[#29473B]',
  badge: 'bg-[#2E6F5E]/12 text-[#235749] dark:text-[#96C7B8] border-[#2E6F5E]/20 dark:border-[#4A8B78]/30',
  grade: 'bg-white/85 dark:bg-[#1B3028] text-[#235749] dark:text-[#B3D8CD] border-[#C7DDD2] dark:border-[#325748]',
  accentBar: 'bg-[#2E6F5E]',
};

// Curated distinct card palettes so every new question gets a fresh, harmonious color
const CARD_PALETTES = [
  {
    card: 'bg-sky-50/75 dark:bg-sky-950/30 border-sky-200/80 dark:border-sky-800/60',
    badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/20',
    grade: 'bg-white/80 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200 border-sky-200/70 dark:border-sky-700/60',
    accentBar: 'bg-sky-500',
  },
  {
    card: 'bg-emerald-50/75 dark:bg-emerald-950/30 border-emerald-200/80 dark:border-emerald-800/60',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    grade: 'bg-white/80 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border-emerald-200/70 dark:border-emerald-700/60',
    accentBar: 'bg-emerald-500',
  },
  {
    card: 'bg-amber-50/75 dark:bg-amber-950/30 border-amber-200/80 dark:border-amber-800/60',
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/20',
    grade: 'bg-white/80 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border-amber-200/70 dark:border-amber-700/60',
    accentBar: 'bg-amber-500',
  },
  {
    card: 'bg-rose-50/75 dark:bg-rose-950/30 border-rose-200/80 dark:border-rose-800/60',
    badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/20',
    grade: 'bg-white/80 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200 border-rose-200/70 dark:border-rose-700/60',
    accentBar: 'bg-rose-500',
  },
  {
    card: 'bg-indigo-50/75 dark:bg-indigo-950/30 border-indigo-200/80 dark:border-indigo-800/60',
    badge: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
    grade: 'bg-white/80 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200 border-indigo-200/70 dark:border-indigo-700/60',
    accentBar: 'bg-indigo-500',
  },
  {
    card: 'bg-teal-50/75 dark:bg-teal-950/30 border-teal-200/80 dark:border-teal-800/60',
    badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/20',
    grade: 'bg-white/80 dark:bg-teal-900/50 text-teal-800 dark:text-teal-200 border-teal-200/70 dark:border-teal-700/60',
    accentBar: 'bg-teal-500',
  },
];

function loadQuestions() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
}

function formatPersianDate(isoString) {
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return 'الان';
  }
}

function formatRangeLabel(range) {
  if (!range?.from) return 'انتخاب بازه زمانی';
  try {
    const fmt = new Intl.DateTimeFormat('fa-IR', { month: 'short', day: 'numeric' });
    if (range.to) return `${fmt.format(range.from)} تا ${fmt.format(range.to)}`;
    return `از ${fmt.format(range.from)}`;
  } catch {
    return 'بازه انتخاب‌شده';
  }
}

function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function endOfDay(date) {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

function StudentTeachersQA() {
  const [questions, setQuestions] = useState(loadQuestions);
  const [filter, setFilter] = useState('همه');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState(undefined);

  // Modal & delete confirmation state
  const [modalMounted, setModalMounted] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingQuestionId, setEditingQuestionId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Form state inside modal
  const [grade, setGrade] = useState('دهم');
  const [subject, setSubject] = useState('ریاضی ۲');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [titleError, setTitleError] = useState(false);
  const [titleShaking, setTitleShaking] = useState(false);
  const [bodyError, setBodyError] = useState(false);
  const [bodyShaking, setBodyShaking] = useState(false);

  const titleWrapRef = useRef(null);
  const bodyWrapRef = useRef(null);
  const shakeTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
    } catch {}
  }, [questions]);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openModal = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setEditingQuestionId(null);
    setGrade('دهم');
    setSubject('ریاضی ۲');
    setTitle('');
    setBody('');
    setTitleError(false);
    setBodyError(false);
    setModalMounted(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setModalVisible(true));
    });
  };

  const openEditModal = (question) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setEditingQuestionId(question.id);
    setGrade(question.grade || 'دهم');
    setSubject(question.subject || 'ریاضی ۲');
    setTitle(question.title || '');
    setBody(question.body || '');
    setTitleError(false);
    setBodyError(false);
    setModalMounted(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setModalVisible(true));
    });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setQuestions((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const closeModal = () => {
    setModalVisible(false);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setModalMounted(false);
    }, 260);
  };

  useEffect(() => {
    if (!modalMounted) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalMounted]);

  const triggerShake = (which) => {
    if (which === 'title') {
      setTitleError(true);
      setTitleShaking(false);
      window.requestAnimationFrame(() => {
        if (titleWrapRef.current) void titleWrapRef.current.offsetWidth;
        setTitleShaking(true);
      });
    } else {
      setBodyError(true);
      setBodyShaking(false);
      window.requestAnimationFrame(() => {
        if (bodyWrapRef.current) void bodyWrapRef.current.offsetWidth;
        setBodyShaking(true);
      });
    }
    if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = window.setTimeout(() => {
      setTitleShaking(false);
      setBodyShaking(false);
    }, 300);
  };

  const submitQuestion = async () => {
    const missingTitle = !title.trim();
    const missingBody = !body.trim();
    if (missingTitle) triggerShake('title');
    if (missingBody) triggerShake('body');
    if (missingTitle || missingBody) {
      throw new Error('لطفاً عنوان و توضیحات را بنویسید');
    }

    await new Promise((resolve) => setTimeout(resolve, 260));

    if (editingQuestionId !== null) {
      setQuestions((prev) =>
        prev.map((item) =>
          item.id === editingQuestionId
            ? { ...item, grade, subject, title: title.trim(), body: body.trim() }
            : item
        )
      );
    } else {
      const nextColorIndex = questions.length % CARD_PALETTES.length;
      const newQuestion = {
        id: Date.now(),
        grade,
        subject,
        title: title.trim(),
        body: body.trim(),
        author: 'شما (سارا رضایی)',
        createdAt: new Date().toISOString(),
        colorIndex: nextColorIndex,
        answers: [],
      };
      setQuestions((prev) => [newQuestion, ...prev]);
    }

    setEditingQuestionId(null);
    setTitle('');
    setBody('');
    setTitleError(false);
    setBodyError(false);

    // Let Liquid Glass action button show success momentarily, then close with animation
    window.setTimeout(() => {
      closeModal();
    }, 520);
  };

  const visibleQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    const fromMs = dateRange?.from ? startOfDay(dateRange.from) : null;
    const toMs = dateRange?.to
      ? endOfDay(dateRange.to)
      : dateRange?.from
        ? endOfDay(dateRange.from)
        : null;

    return questions.filter((item) => {
      if (filter !== 'همه' && item.subject !== filter) return false;

      if (qLower) {
        const hay = `${item.title} ${item.body} ${item.subject} ${item.grade || ''} ${
          item.answers?.map((a) => `${a.teacher} ${a.text}`).join(' ') || ''
        }`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }

      if (fromMs !== null) {
        const itemMs = item.createdAt ? new Date(item.createdAt).getTime() : item.id;
        if (itemMs < fromMs || (toMs !== null && itemMs > toMs)) return false;
      }

      return true;
    });
  }, [questions, filter, searchQuery, dateRange]);

  const newestQuestionId = questions[0]?.id ?? null;

  const searchLayers = useMemo(() => {
    const allItems = questions.map((q) => ({
      value: String(q.id),
      label: q.title,
      description: `${q.subject}${q.grade ? ` · پایه ${q.grade}` : ''}`,
      keywords: [q.body, q.subject, q.grade || '', ...(q.answers?.map((a) => `${a.teacher} ${a.text}`) || [])],
    }));
    const answeredItems = questions
      .filter((q) => (q.answers?.length ?? 0) > 0)
      .map((q) => ({
        value: String(q.id),
        label: q.title,
        description: q.answers[0]?.teacher || q.subject,
        keywords: [q.body, q.subject, ...(q.answers?.map((a) => `${a.teacher} ${a.text}`) || [])],
      }));

    return [
      {
        value: 'all-questions',
        label: 'همه پرسش‌ها',
        icon: <HelpCircle className="size-4" />,
        items: allItems,
      },
      {
        value: 'answered-questions',
        label: 'پاسخ‌داده‌شده',
        icon: <CheckCircle className="size-4" />,
        items: answeredItems,
      },
    ];
  }, [questions]);

  return (
    <div className="flex-1 flex flex-col bg-gray-100 dark:bg-gray-900">
      <main dir="rtl" className="grow px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">پرسش از معلم‌ها</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              سؤال‌های درسی خود را بر اساس پایه و درس ثبت کنید تا معلم‌های متخصص پاسخ دهند
            </p>
          </div>

          {questions.length > 0 && (
            <div dir="ltr" className="shrink-0">
              <GlassButton
                type="button"
                material="tinted"
                size="md"
                onClick={openModal}
                className="bg-violet-500 text-white text-sm px-4"
              >
                <span dir="rtl" className="inline-flex items-center gap-2">
                  <Plus className="size-4" />
                  <span>پرسش جدید</span>
                </span>
              </GlassButton>
            </div>
          )}
        </div>

        <SkeletonReveal delay={280}>
          {questions.length === 0 ? (
            /* First-Time Empty State (@reui/c-empty-17 style: dual chat-bubble illustration) */
            <section className="t-page-enter bg-white dark:bg-gray-800 rounded-3xl border border-dashed border-gray-200 dark:border-gray-700/70 shadow-xs px-6 py-16 text-center flex flex-col items-center justify-center max-w-2xl mx-auto mt-6">
              {/* Dual chat-bubble illustration */}
              <div aria-hidden="true" className="relative w-44 h-28 mb-6 select-none">
                {/* Back muted chat bubble */}
                <div className="absolute top-0 right-2 w-32 rounded-2xl rounded-tr-sm bg-gray-100 dark:bg-gray-700/75 border border-gray-200/90 dark:border-gray-600/60 p-3 shadow-xs">
                  <div className="h-2 w-20 rounded-full bg-gray-300/90 dark:bg-gray-500/70 mb-2" />
                  <div className="h-2 w-14 rounded-full bg-gray-300/70 dark:bg-gray-500/50" />
                </div>
                {/* Front primary-tinted chat bubble */}
                <div className="absolute bottom-0 left-2 w-34 rounded-2xl rounded-tl-sm bg-[#3754AA]/12 dark:bg-[#3754AA]/25 border border-[#3754AA]/25 dark:border-[#6A86DF]/35 backdrop-blur-xs p-3 shadow-sm">
                  <div className="h-2 w-22 rounded-full bg-[#3754AA]/65 dark:bg-[#8BA4EE]/80 mb-2" />
                  <div className="h-2 w-16 rounded-full bg-[#3754AA]/40 dark:bg-[#8BA4EE]/55" />
                </div>
              </div>

              <h2 className="text-lg md:text-xl font-bold text-gray-800 dark:text-gray-100">
                هنوز هیچ پرسشی انجام نشده است
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md leading-relaxed">
                برای ثبت اولین پرسش خود و دریافت پاسخ از معلم‌های کلاس‌یار، دکمه زیر را بزنید.
              </p>
              <div dir="ltr" className="mt-6">
                <GlassButton
                  type="button"
                  material="tinted"
                  size="lg"
                  onClick={openModal}
                  className="bg-[#3754AA] text-white text-sm px-6"
                >
                  <span dir="rtl" className="inline-flex items-center gap-2">
                    <Sparkles className="size-4" />
                    <span>ایجاد اولین پرسش</span>
                  </span>
                </GlassButton>
              </div>
            </section>
          ) : (
            /* Questions Dashboard */
            <div className="space-y-5">
              {/* Filter Bar: Subject Tabs + Calendar Range + Search */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200/70 dark:border-gray-700/60 shadow-xs p-4 flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Subject Tabs */}
                  <div dir="ltr" className="max-w-full overflow-x-clip overflow-y-visible">
                    <GlassTabs
                      aria-label="فیلتر درس‌ها"
                      value={filter}
                      onValueChange={setFilter}
                      size="md"
                      options={SUBJECT_FILTER_OPTIONS}
                    />
                  </div>

                  {/* Date Range Calendar Popover right beside the tabs */}
                  <div className="flex items-center gap-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className={`inline-flex items-center gap-2 h-10 px-3.5 rounded-full border text-xs font-semibold transition cursor-pointer ${
                            dateRange?.from
                              ? 'bg-violet-500/12 border-violet-500/35 text-violet-700 dark:text-violet-300'
                              : 'bg-gray-50 dark:bg-gray-900/60 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          <CalendarIcon className="size-4 shrink-0" />
                          <span>{formatRangeLabel(dateRange)}</span>
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="t-dropdown-morph w-auto p-0 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl"
                        align="start"
                        sideOffset={8}
                        collisionPadding={12}
                      >
                        <div dir="ltr">
                          <Calendar
                            mode="range"
                            defaultMonth={dateRange?.from || new Date()}
                            selected={dateRange}
                            onSelect={setDateRange}
                          />
                        </div>
                        {dateRange?.from && (
                          <div dir="rtl" className="px-3 pb-3 pt-1 border-t border-gray-100 dark:border-gray-700/60 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setDateRange(undefined)}
                              className="inline-flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                            >
                              <RotateCcw className="size-3.5" />
                              <span>حذف بازه زمانی</span>
                            </button>
                          </div>
                        )}
                      </PopoverContent>
                    </Popover>

                    {dateRange?.from && (
                      <button
                        type="button"
                        onClick={() => setDateRange(undefined)}
                        aria-label="پاک کردن بازه زمانی"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 hover:text-gray-800 dark:text-gray-300 transition cursor-pointer"
                      >
                        <X className="size-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Liquid Glass Search Bar */}
                <div dir="ltr" className="w-full">
                  <GlassSearch
                    label="جست‌وجوی پرسش"
                    placeholder="جست‌وجو در عنوان، توضیحات یا پاسخ معلم..."
                    layers={searchLayers}
                    onQueryChange={(q) => setSearchQuery(q)}
                    onAction={(item) => setSearchQuery(item.label)}
                    empty="پرسشی با این عبارت پیدا نشد."
                    className="!w-full"
                  />
                </div>
              </div>

              {/* Questions List */}
              {visibleQuestions.length > 0 ? (
                <div key={`${filter}-${searchQuery}-${dateRange?.from?.toISOString() || ''}`} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {visibleQuestions.map((q, index) => {
                    const isAnswered = (q.answers?.length ?? 0) > 0;
                    const isNewest = q.id === newestQuestionId;
                    const palette = isAnswered
                      ? ANSWERED_SAGE_PALETTE
                      : CARD_PALETTES[(q.colorIndex ?? index) % CARD_PALETTES.length];

                    const cardInner = (
                      <>
                        {!isNewest && (
                          <div className={`absolute top-0 inset-x-0 h-1 ${palette.accentBar} opacity-80`} />
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {q.grade && (
                              <span
                                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                                  isNewest
                                    ? 'bg-white/15 text-white border-white/25'
                                    : palette.grade
                                }`}
                              >
                                پایه {q.grade}
                              </span>
                            )}
                            <span
                              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                                isNewest
                                  ? 'bg-white/20 text-white border-white/30'
                                  : palette.badge
                              }`}
                            >
                              {q.subject}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                                isNewest
                                  ? 'bg-white/15 text-white border border-white/25'
                                  : q.answers?.length > 0
                                    ? 'bg-[#2E6F5E]/12 text-[#235749] dark:text-[#96C7B8] border border-[#2E6F5E]/20'
                                    : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 border border-gray-200/70 dark:border-gray-700'
                              }`}
                            >
                              {q.answers?.length > 0 ? `${q.answers.length} پاسخ معلم` : 'در انتظار پاسخ معلم'}
                            </span>

                            <div dir="ltr" className="inline-flex">
                              <GlassMenu>
                                <GlassMenuTrigger
                                  aria-label="گزینه‌های پرسش"
                                  material={isNewest ? 'tinted' : 'clear'}
                                  className={`!w-8 !h-8 !min-h-0 !px-0 rounded-full ${
                                    isNewest
                                      ? '!bg-white/15 !text-white border border-white/25 hover:!bg-white/25'
                                      : '!text-gray-600 dark:!text-gray-300 border border-gray-200/70 dark:border-gray-700/60'
                                  }`}
                                >
                                  <MoreVertical className="size-4" />
                                </GlassMenuTrigger>
                                <GlassMenuContent align="start" sideOffset={6} className="text-right">
                                  <div dir="rtl">
                                    <GlassMenuItem onSelect={() => openEditModal(q)}>
                                      <Pencil className="size-4" />
                                      <span>ویرایش سؤال</span>
                                    </GlassMenuItem>
                                    <GlassMenuSeparator />
                                    <GlassMenuItem destructive onSelect={() => setDeleteTarget(q)}>
                                      <Trash2 className="size-4" />
                                      <span>حذف پیام</span>
                                    </GlassMenuItem>
                                  </div>
                                </GlassMenuContent>
                              </GlassMenu>
                            </div>
                          </div>
                        </div>

                        <h3
                          className={`text-base font-bold mb-1.5 text-right ${
                            isNewest ? 'text-white' : 'text-gray-800 dark:text-gray-100'
                          }`}
                        >
                          {q.title}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line break-words text-right mb-4 ${
                            isNewest ? 'text-white/90' : 'text-gray-600 dark:text-gray-300'
                          }`}
                        >
                          {q.body}
                        </p>

                        {q.answers?.length > 0 && (
                          <div className="space-y-2 mb-3">
                            {q.answers.map((ans, idx) => (
                              <div
                                key={idx}
                                className={`p-3.5 rounded-xl border ${
                                  isNewest
                                    ? 'bg-white/15 border-white/25 text-white'
                                    : 'bg-white/80 dark:bg-gray-900/50 border-gray-200/70 dark:border-gray-700/60'
                                }`}
                              >
                                <div
                                  className={`text-xs font-bold mb-1 ${
                                    isNewest ? 'text-white' : 'text-[#235749] dark:text-[#96C7B8]'
                                  }`}
                                >
                                  {ans.teacher}
                                </div>
                                <p
                                  className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                                    isNewest ? 'text-white/90' : 'text-gray-700 dark:text-gray-200'
                                  }`}
                                >
                                  {ans.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        <div
                          className={`text-[11px] flex items-center justify-between pt-2 border-t ${
                            isNewest
                              ? 'text-white/75 border-white/20'
                              : 'text-gray-500 dark:text-gray-400 border-black/5 dark:border-white/10'
                          }`}
                        >
                          <span>{q.author}</span>
                          <span>{q.createdAt ? formatPersianDate(q.createdAt) : q.time}</span>
                        </div>
                      </>
                    );

                    if (isNewest) {
                      return (
                        <GlassCard
                          key={q.id}
                          material="tinted"
                          optics={{ borderColor: '#ffffff', borderAlpha: 0.35, borderWidth: 1 }}
                          style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}
                          className="t-qa-item relative overflow-hidden rounded-2xl p-5 bg-[#3754AA] text-white"
                        >
                          {cardInner}
                        </GlassCard>
                      );
                    }

                    return (
                      <article
                        key={q.id}
                        style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}
                        className={`t-qa-item relative overflow-hidden rounded-2xl border shadow-xs p-5 transition hover:shadow-md ${palette.card}`}
                      >
                        {cardInner}
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="t-qa-item bg-white dark:bg-gray-800 rounded-2xl shadow-xs border border-gray-200/70 dark:border-gray-700/60 p-10 text-center">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    پرسشی با این فیلترها پیدا نشد.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFilter('همه');
                      setSearchQuery('');
                      setDateRange(undefined);
                    }}
                    className="mt-3 text-xs font-semibold text-violet-600 dark:text-violet-300 hover:underline cursor-pointer"
                  >
                    نمایش همه پرسش‌ها
                  </button>
                </div>
              )}
            </div>
          )}
        </SkeletonReveal>
      </main>

      {/* Animated Create Question Modal */}
      {modalMounted && (
        <div
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-question-modal-title"
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
            modalVisible ? 'bg-gray-950/55 backdrop-blur-sm opacity-100' : 'bg-gray-950/0 backdrop-blur-none opacity-0'
          }`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className={`w-full max-w-lg rounded-3xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/70 shadow-2xl p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              modalVisible
                ? 'opacity-100 scale-100 translate-y-0 blur-0'
                : 'opacity-0 scale-95 translate-y-4 blur-[4px]'
            }`}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 id="new-question-modal-title" className="text-lg font-bold text-gray-800 dark:text-gray-100">
                  {editingQuestionId !== null ? 'ویرایش پرسش' : 'ثبت پرسش جدید'}
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  پایه، درس، عنوان و توضیحات سؤال خود را وارد کنید
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="بستن پنجره"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 hover:text-gray-800 dark:text-gray-300 transition cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitQuestion().catch(() => {});
              }}
              noValidate
              className="space-y-4"
            >
              {/* 1. Grade & 2. Subject with GlassSelect */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <GlassSelect
                  label="پایه"
                  value={grade}
                  onValueChange={(val) => val && setGrade(val)}
                  options={GRADE_OPTIONS}
                  className="w-full"
                />
                <GlassSelect
                  label="درس"
                  value={subject}
                  onValueChange={(val) => val && setSubject(val)}
                  options={SUBJECT_OPTIONS}
                  className="w-full"
                />
              </div>

              {/* 3. Title */}
              <div className={`t-input-wrap ${titleError ? 'is-error' : ''}`}>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
                  عنوان پرسش
                </label>
                <div
                  ref={titleWrapRef}
                  className={`t-input rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 ${
                    titleError ? 'is-error' : ''
                  } ${titleShaking ? 'is-shaking' : ''}`}
                >
                  <input
                    type="text"
                    dir="rtl"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (titleError) setTitleError(false);
                    }}
                    placeholder="مثلاً: روش حل معادله مثلثاتی..."
                    aria-invalid={titleError}
                    className="w-full h-10 rounded-2xl border-0 bg-transparent px-3.5 text-sm text-right text-gray-800 dark:text-gray-100 focus:ring-0"
                  />
                </div>
                {titleError && (
                  <p className="t-error-msg mt-1 px-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                    نمیشه خالی باشه
                  </p>
                )}
              </div>

              {/* 4. Description */}
              <div className={`t-input-wrap ${bodyError ? 'is-error' : ''}`}>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
                  توضیحات
                </label>
                <div
                  ref={bodyWrapRef}
                  className={`t-input rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 ${
                    bodyError ? 'is-error' : ''
                  } ${bodyShaking ? 'is-shaking' : ''}`}
                >
                  <textarea
                    rows={4}
                    dir="rtl"
                    value={body}
                    onChange={(e) => {
                      setBody(e.target.value);
                      if (bodyError) setBodyError(false);
                    }}
                    placeholder="متن سؤال یا قسمتی که برایتان مبهم است را بنویسید..."
                    aria-invalid={bodyError}
                    className="w-full rounded-2xl border-0 bg-transparent px-3.5 py-2.5 text-sm text-right text-gray-800 dark:text-gray-100 leading-relaxed resize-y focus:ring-0"
                  />
                </div>
                {bodyError && (
                  <p className="t-error-msg mt-1 px-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                    نمیشه خالی باشه
                  </p>
                )}
              </div>

              {/* 5. Liquid Glass Submit Action Button */}
              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition cursor-pointer"
                >
                  انصراف
                </button>
                <span dir="ltr" className="inline-flex">
                  <GlassActionButton
                    aria-label={editingQuestionId !== null ? 'ذخیره تغییرات' : 'ارسال برای معلم'}
                    material="tinted"
                    size="md"
                    onAction={submitQuestion}
                    pendingLabel={<span dir="rtl">{editingQuestionId !== null ? 'در حال ذخیره' : 'در حال ارسال'}</span>}
                    successLabel={<span dir="rtl">{editingQuestionId !== null ? 'ذخیره شد' : 'ارسال شد'}</span>}
                    resetAfter={700}
                    icon={<Plus className="size-4" />}
                    className="bg-violet-500 text-white text-sm"
                  >
                    <span dir="rtl">{editingQuestionId !== null ? 'ذخیره تغییرات' : 'ارسال برای معلم'}</span>
                  </GlassActionButton>
                </span>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Delete Confirmation Liquid Glass Dialog */}
      <GlassDialog
        alert
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <GlassDialogContent dir="rtl" className="text-right max-w-md">
          <GlassDialogTitle className="text-right">حذف پیام</GlassDialogTitle>
          <GlassDialogDescription className="text-right leading-relaxed">
            آیا مطمئن هستید که می‌خواهید پرسش «{deleteTarget?.title}» را حذف کنید؟ این عمل قابل بازگشت نیست.
          </GlassDialogDescription>
          <GlassDialogFooter className="flex-row-reverse justify-start gap-2.5 pt-2">
            <GlassDialogClose variant="quiet">انصراف</GlassDialogClose>
            <GlassDialogClose variant="destructive" onClick={confirmDelete}>
              بله، حذف شود
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  );
}

export default StudentTeachersQA;
