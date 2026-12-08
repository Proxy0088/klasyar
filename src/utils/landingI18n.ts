import { useEffect, useState } from 'react';

export type LandingLang = 'fa' | 'en';

const STORAGE_KEY = 'klasyar-lang';
const LANG_EVENT = 'klasyar-lang-change';

export function getLandingLang(): LandingLang {
  if (typeof window === 'undefined') return 'fa';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'fa';
  } catch {
    return 'fa';
  }
}

export function setLandingLang(lang: LandingLang) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {}

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const targets = [
    document.getElementById('main'),
    document.getElementById('footer'),
    document.querySelector<HTMLElement>('#navigation .nav-links'),
    document.querySelector<HTMLElement>('#navigation .nav-logo'),
    document.querySelector<HTMLElement>('#navigation .nav-cta'),
  ].filter((el): el is HTMLElement => Boolean(el));

  if (reduced || targets.length === 0) {
    applyLandingDomTranslations(lang);
    window.dispatchEvent(new CustomEvent<LandingLang>(LANG_EVENT, { detail: lang }));
    return;
  }

  const rawDur = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--text-swap-dur')
  );
  const dur = Number.isFinite(rawDur) && rawDur > 0 ? rawDur : 150;

  targets.forEach((el) => {
    el.classList.add('t-text-swap', 'is-exit');
    el.style.display = el.id === 'main' || el.id === 'footer' ? 'block' : '';
  });

  window.setTimeout(() => {
    applyLandingDomTranslations(lang);
    window.dispatchEvent(new CustomEvent<LandingLang>(LANG_EVENT, { detail: lang }));

    targets.forEach((el) => {
      el.classList.remove('is-exit');
      el.classList.add('is-enter-start');
      void el.offsetHeight;
      el.classList.remove('is-enter-start');
    });

    window.setTimeout(() => {
      targets.forEach((el) => {
        el.classList.remove('t-text-swap');
        el.style.display = '';
      });
    }, dur + 30);
  }, dur);
}

export function useLandingLang(): [LandingLang, (lang: LandingLang) => void] {
  const [lang, setLangState] = useState<LandingLang>(getLandingLang);

  useEffect(() => {
    applyLandingDomTranslations(lang);
    const handler = (e: Event) => {
      const next = (e as CustomEvent<LandingLang>).detail;
      if (next === 'fa' || next === 'en') setLangState(next);
    };
    window.addEventListener(LANG_EVENT, handler);
    return () => window.removeEventListener(LANG_EVENT, handler);
  }, []);

  const update = (next: LandingLang) => {
    setLangState(next);
    setLandingLang(next);
  };

  return [lang, update];
}

const SINGLE_SELECTORS: Record<LandingLang, Record<string, string>> = {
  fa: {
    '.skip': 'رفتن به محتوای اصلی',
    '#op-title': 'همراه هوشمند یادگیری و تدریس.',
    '#opening .op-body': 'دستیار هوش مصنوعی، برنامه‌ریزی مطالعه و رفع اشکال فوری برای دانش‌آموزان، در کنار تخته هوشمند و ابزارهای تدریس برای معلم‌ها.',
    '#opening .op-copy .m-btn__label': 'راه‌های استفاده',
    '#packs-title': 'تمرین‌های آماده‌ی تولید، برای هر هدف.',
    '#packs .packs-intro': 'هدف تدریس را انتخاب کنید و وارد فرم سؤال‌ساز شوید؛ پاسخ‌ها و پیش‌نمایش تمرین را پیش از استفاده در کلاس مرور کنید.',
    '#packs .packs-nights legend': 'برای پایه',
    '#how-title': 'کلاس‌یار چطور کار می‌کند',
    '#how .how-intro': 'از اولین یادداشت تا مرور پیشرفت کلاس، هر قدم در صفحه‌ی مخصوص خودش در دسترس شماست.',
    '#fitting-title': 'هر ابزار، متناسب با کلاس شما.',
    '#fitting .fit-intro': 'تدریس یک‌اندازه نیست. با اسکرول ببینید چطور هر بخش کلاس‌یار یک نیاز مشخص آموزشی را پوشش می‌دهد.',
    '#care-title': 'شش ابزار، برای موفقیت دانش‌آموز و آسودگی معلم.',
    '#care .care-intro': 'چه دانش‌آموزی که دنبال یادگیری عمیق و برنامه‌ریزی است، چه معلمی که کلاس را هدایت می‌کند؛ همه‌چیز یکجا آماده است.',
    '#routes-title': 'برای هر پایه، یک مسیر تمرین.',
    '#routes .routes-intro': 'مثال‌هایی برای شروع انتخاب‌های نمونه‌سؤال‌ساز. در صفحه‌ی فرم، پایه، درس، مبحث و سطح را خودتان تنظیم می‌کنید.',
    '#trips-title': 'هر ابزار، یک گام برای یادگیری بهتر.',
    '#trips .trips-intro': 'روی پیش‌نمایش هر ابزار کلیک کنید تا همان صفحه را در کلاس‌یار ببینید.',
    '#faq-title': 'قبل از اولین کلاس چه باید بدانیم؟',
    '#footer .foot-form__label': 'تدریس بعدی را از همین‌جا شروع کنید.',
    '#footer .foot-form__row .m-btn__label': 'ثبت‌نام و ورود',
    '#footer .foot-form__row .m-link-2': 'باز کردن تخته ←',
    '#footer .foot-form__msg': 'پیش‌نمایش فارسی تمام ابزارهای آموزشی',
    '#footer .foot-word': 'کلاس‌یار',
  },
  en: {
    '.skip': 'Skip to main content',
    '#op-title': 'Your intelligent teaching & study companion.',
    '#opening .op-body': 'An AI study tutor, weekly planner, and instant Q&A for students—paired with a smart board and question generator for teachers.',
    '#opening .op-copy .m-btn__label': 'How it works',
    '#packs-title': 'Ready-to-generate practice, for every goal.',
    '#packs .packs-intro': 'Pick your teaching goal and open the generator; preview questions and step-by-step answers before class.',
    '#packs .packs-nights legend': 'Grade',
    '#how-title': 'How Klasyar works',
    '#how .how-intro': 'From your first note to tracking class progress, every step lives on its own focused workspace.',
    '#fitting-title': 'Every tool, tailored to your class.',
    '#fitting .fit-intro': 'Teaching is never one-size-fits-all. Scroll to see how each Klasyar workspace supports a real classroom need.',
    '#care-title': 'Six workspaces for student mastery and teacher clarity.',
    '#care .care-intro': 'Whether you are a student planning daily study or a teacher guiding an entire class, everything is ready in one place.',
    '#routes-title': 'A clear practice track for every grade.',
    '#routes .routes-intro': 'Sample starting presets for the question generator—customize grade, subject, chapter, and difficulty anytime.',
    '#trips-title': 'Every workspace, one step closer to mastery.',
    '#trips .trips-intro': 'Click any preview to jump straight into that Klasyar workspace.',
    '#faq-title': 'What should we know before the first class?',
    '#footer .foot-form__label': 'Start your next lesson right here.',
    '#footer .foot-form__row .m-btn__label': 'Sign in / Register',
    '#footer .foot-form__row .m-link-2': 'Open Smart Board →',
    '#footer .foot-form__msg': 'Bilingual preview of all Klasyar learning tools',
    '#footer .foot-word': 'Klasyar',
  },
};

const LIST_TRANSLATIONS: Record<LandingLang, Array<[string, string[]]>> = {
  fa: [
    ['#packs .packs-nights__option span', ['دهم', 'یازدهم', 'دوازدهم']],
    ['#packs .pack h3', ['تمرین متنوع', 'آمادگی آزمون', 'تقویت مفاهیم', 'مرور فصل']],
    [
      '#packs .pack__items .m-badge-2',
      [
        'در جلسه‌ی تدریس', 'ریاضی / فیزیک / شیمی', 'تستی، تشریحی و مفهومی', 'پاسخ تشریحی',
        'تا روز امتحان', 'انتخاب پایه و مبحث', 'با پاسخ تشریحی', 'پاسخ تشریحی',
        'در برنامه‌ی شخصی', 'حل گام‌به‌گام', 'مثال‌های مشابه', 'پاسخ تشریحی',
        'در پایان هر فصل', 'به انتخاب معلم', 'تمرین و مرور اشتباه', 'پاسخ تشریحی',
      ],
    ],
    ['#packs .pack__price data', ['۵ سؤال', '۵ سؤال', '۵ سؤال', '۵ سؤال']],
    ['#how .how-step__num', ['۰۱', '۰۲', '۰۳', '۰۴']],
    ['#how .how-step__title', ['بنویسید', 'مرور کنید', 'تمرین بسازید', 'کلاس را دنبال کنید']],
    [
      '#how .how-step__text',
      [
        'دست‌نوشته یا فرمول موردنظر تدریس را در تخته وارد کنید. هدف این جلسه، توضیح مفهوم یا حل یک تمرین است.',
        'حل تشریحی و توضیح آماده را بررسی کنید و متناسب با کلاس خودتان انتخاب یا ویرایش کنید.',
        'در نمونه‌سؤال‌ساز پایه، مبحث، تعداد و سطح سختی را انتخاب کنید تا تمرین‌های متنوع پیش‌رویتان باشد.',
        'در داشبورد و پنل کلاس فعالیت، تکالیف و پیشرفت دانش‌آموزان را کنار هم ببینید و آموزش بعدی را برنامه‌ریزی کنید.',
      ],
    ],
    ['#fitting .fit-story h3', ['تخته تدریس', 'نمونه‌سؤال', 'پنل کلاس']],
    [
      '#fitting .fit-story p',
      [
        'ابتدا موضوع و فرمول را وارد کنید؛ بخش‌های حل و سؤال‌های مرتبط مرحله‌به‌مرحله در دسترس شما قرار می‌گیرند.',
        'با انتخاب پایه و مبحث تمرین بسازید و درجات سختی و پاسخ‌ها را کنار هم بررسی کنید؛ از تمرین کلاسی تا آزمون فصلی.',
        'وضعیت فعالیت هر دانش‌آموز را کنار هم دنبال کنید و با نگاه دقیق‌تری زمان تدریس و تمرین بعدی را انتخاب کنید.',
      ],
    ],
    ['#fitting .fit-story a.m-link-2', ['مشاهده‌ی تخته تدریس ←', 'مشاهده‌ی نمونه‌سؤال ←', 'مشاهده‌ی پنل کلاس ←']],
    [
      '#care .care-step',
      ['ابزار ۱ از ۶ · دانش‌آموز', 'ابزار ۲ از ۶ · دانش‌آموز', 'ابزار ۳ از ۶', 'ابزار ۴ از ۶', 'ابزار ۵ از ۶', 'ابزار ۶ از ۶'],
    ],
    ['#care .care-panel h3', ['دستیار هوشمند درسی', 'برنامه‌ریزی و پیشرفت', 'کلاس', 'پیگیری', 'تجربه‌ی مشترک', 'بررسی پاسخ']],
    [
      '#care .care-panel p.m-text-7',
      [
        'هر سؤال درسی را بپرسید و توضیح مرحله‌به‌گام، نکته امتحانی و مثال مشابه را فوری دریافت کنید.',
        'کارهای امروز را مرتب کنید، برنامه هفتگی را ببینید و درصد پیشرفت مطالعه را زنده دنبال کنید.',
        'همه‌ی دانش‌آموزان و وضعیت فعالیت‌شان را در یک نمای منظم و ساده دنبال کنید.',
        'برای هر کلاس تصویری از پیشرفت و فعالیت روزانه داشته باشید تا تصمیم بعدی دقیق‌تر شود.',
        'از پرسش‌های سایر معلم‌ها دیدن کنید و نگاه خودتان را به گفت‌وگوی آموزشی اضافه کنید.',
        'هوش مصنوعی پیشنهاد می‌دهد؛ معلم انتخاب، ویرایش و تأیید نهایی را انجام می‌دهد.',
      ],
    ],
    ['#routes .routes-table thead th', ['موضوع', 'پایه', 'مبحث', 'سطح']],
    ['#routes .routes-table tbody th', ['جبر و معادله', 'هندسه‌ی تحلیلی', 'شیمی آلی', 'فیزیک و حرکت']],
    [
      '#routes .routes-table tbody td',
      [
        'پایه‌ی دهم', 'فصل ۳', 'متوسط',
        'پایه‌ی یازدهم', 'فصل ۲', 'پیشرفته',
        'پایه‌ی دوازدهم', 'فصل ۱', 'متوسط',
        'پایه‌ی دهم', 'فصل ۲', 'مقدماتی',
      ],
    ],
    [
      '#trips .trips-quote',
      [
        '«متن دست‌نوشته به آموزش مرتب و حل قابل بررسی تبدیل می‌شود.»',
        '«برای هر پایه و هر موضوع، تمرین متناسب با سطح کلاس طراحی کنید.»',
        '«پاسخ پیشنهادی را بررسی کنید؛ انتخاب نهایی آموزشی با معلم است.»',
      ],
    ],
    ['#trips .trips-cell--quote footer', ['تخته هوشمند · کلاس‌یار', 'نمونه‌سؤال‌ساز · کلاس‌یار', 'همراه معلم · کلاس‌یار']],
    ['#footer .foot-links a', ['سؤال‌ساز', 'پنل کلاس', 'بازار پرسش', 'سؤالات متداول']],
    ['#footer .foot-legal p:first-child', ['© ۲۰۲۶ کلاس‌یار · نسخه‌ی نمایشی پلتفرم آموزشی معلم و کلاس']],
  ],
  en: [
    ['#packs .packs-nights__option span', ['10th', '11th', '12th']],
    ['#packs .pack h3', ['Mixed Practice', 'Exam Readiness', 'Concept Boost', 'Chapter Review']],
    [
      '#packs .pack__items .m-badge-2',
      [
        'In-class session', 'Math / Physics / Chemistry', 'MCQ & descriptive', 'Full solutions',
        'Up to exam day', 'Pick grade & topic', 'With step-by-step key', 'Full solutions',
        'Personal study plan', 'Guided walkthroughs', 'Similar examples', 'Full solutions',
        'End-of-chapter', 'Teacher curated', 'Mistake review', 'Full solutions',
      ],
    ],
    ['#packs .pack__price data', ['5 Questions', '5 Questions', '5 Questions', '5 Questions']],
    ['#how .how-step__num', ['01', '02', '03', '04']],
    ['#how .how-step__title', ['Write', 'Review', 'Generate Practice', 'Follow Your Class']],
    [
      '#how .how-step__text',
      [
        'Enter your handwritten note or formula on the board to explain a concept or solve an exercise.',
        'Review the structured explanation and step-by-step solution, then edit it to match your class.',
        'Pick grade, topic, count, and difficulty in the generator to get tailored practice sets.',
        'See student activity, assignments, and progress together in the dashboard and class panel.',
      ],
    ],
    ['#fitting .fit-story h3', ['Teaching Board', 'Question Generator', 'Class Panel']],
    [
      '#fitting .fit-story p',
      [
        'Start by entering a topic or formula; step-by-step solutions and related questions appear right alongside it.',
        'Choose grade and chapter to build practice sets and compare difficulty levels—from warm-ups to finals.',
        'Follow each student’s engagement side-by-side and plan your next lesson with clearer insight.',
      ],
    ],
    ['#fitting .fit-story a.m-link-2', ['Open Teaching Board →', 'Open Question Generator →', 'Open Class Panel →']],
    [
      '#care .care-step',
      ['Tool 1 of 6 · Student', 'Tool 2 of 6 · Student', 'Tool 3 of 6', 'Tool 4 of 6', 'Tool 5 of 6', 'Tool 6 of 6'],
    ],
    ['#care .care-panel h3', ['AI Study Tutor', 'Planner & Progress', 'Class Roster', 'Daily Tracking', 'Shared Wisdom', 'Answer Review']],
    [
      '#care .care-panel p.m-text-7',
      [
        'Ask any study question and receive step-by-step explanations, exam tips, and similar examples.',
        'Organize today’s tasks, plan your week day-by-day, and watch your live progress ring.',
        'Follow every student and their recent class activity in one calm, structured view.',
        'Keep a clear daily snapshot of classroom progress so every next teaching step is sharper.',
        'Browse questions from fellow teachers and contribute your own teaching insights.',
        'AI suggests; the teacher selects, edits, and gives final approval.',
      ],
    ],
    ['#routes .routes-table thead th', ['Topic', 'Grade', 'Chapter', 'Level']],
    ['#routes .routes-table tbody th', ['Algebra & Equations', 'Analytic Geometry', 'Organic Chemistry', 'Physics & Motion']],
    [
      '#routes .routes-table tbody td',
      [
        '10th Grade', 'Chapter 3', 'Intermediate',
        '11th Grade', 'Chapter 2', 'Advanced',
        '12th Grade', 'Chapter 1', 'Intermediate',
        '10th Grade', 'Chapter 2', 'Beginner',
      ],
    ],
    [
      '#trips .trips-quote',
      [
        '“Handwritten notes turn into structured lessons and reviewable solutions.”',
        '“Design tailored practice for every grade and topic at your class’s exact level.”',
        '“Review every suggested answer—the final teaching choice stays with the teacher.”',
      ],
    ],
    ['#trips .trips-cell--quote footer', ['Smart Board · Klasyar', 'Question Generator · Klasyar', 'Teacher Companion · Klasyar']],
    ['#footer .foot-links a', ['Generator', 'Class Panel', 'Q&A Market', 'FAQ']],
    ['#footer .foot-legal p:first-child', ['© 2026 Klasyar · Interactive Teaching & Learning Platform Demo']],
  ],
};

export function applyLandingDomTranslations(lang: LandingLang) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  document.title = lang === 'fa' ? 'کلاس‌یار | همراه هوشمند تدریس' : 'Klasyar | Intelligent Teaching Companion';

  const single = SINGLE_SELECTORS[lang];
  for (const [selector, text] of Object.entries(single)) {
    const el = document.querySelector<HTMLElement>(selector);
    if (el) el.textContent = text;
  }

  for (const [selector, values] of LIST_TRANSLATIONS[lang]) {
    const nodes = document.querySelectorAll<HTMLElement>(selector);
    nodes.forEach((node, idx) => {
      if (values[idx] !== undefined) node.textContent = values[idx];
    });
  }

  const isFa = lang === 'fa';
  const opCopy = document.querySelector<HTMLElement>('#opening .op-copy');
  if (opCopy) {
    opCopy.style.direction = isFa ? 'rtl' : 'ltr';
    opCopy.style.textAlign = isFa ? 'right' : 'left';
  }

  for (const id of ['packs', 'how', 'fitting', 'routes', 'trips', 'faq', 'footer']) {
    const sec = document.getElementById(id);
    if (!sec) continue;
    sec.setAttribute('dir', isFa ? 'rtl' : 'ltr');
    if (id !== 'footer') {
      sec.style.direction = isFa ? 'rtl' : 'ltr';
      sec.style.textAlign = isFa ? 'right' : 'left';
    }
  }

  const careHead = document.querySelector<HTMLElement>('#care .care-head');
  if (careHead) {
    careHead.setAttribute('dir', isFa ? 'rtl' : 'ltr');
    careHead.style.direction = isFa ? 'rtl' : 'ltr';
    careHead.style.textAlign = isFa ? 'right' : 'left';
  }

  document.querySelectorAll<HTMLElement>('#care .care-panel').forEach((panel) => {
    panel.setAttribute('dir', isFa ? 'rtl' : 'ltr');
    panel.style.direction = isFa ? 'rtl' : 'ltr';
    panel.style.textAlign = isFa ? 'right' : 'left';
  });
}
