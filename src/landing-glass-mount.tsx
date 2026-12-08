import React from 'react';
import ReactDOM from 'react-dom/client';
import { ArrowLeft, ArrowRight } from '@untitledui/icons';
import { GlassCard } from './components/liquid-glass/glass-card';
import {
  GlassAccordion,
  GlassAccordionList,
  GlassAccordionItem,
  GlassAccordionTrigger,
  GlassAccordionContent,
} from './components/liquid-glass/glass-accordion';
import { StepStack, type Step } from './components/ui/step-stack';
import { useLandingLang } from './utils/landingI18n';
import './css/landing-glass.css';

const KIT_ITEMS = {
  fa: [
    {
      title: 'دستیار هوشمند AI',
      desc: 'حل گام‌به‌گام تمرین‌ها، توضیح مفاهیم سخت و آمادگی آزمون.',
      tag: 'دستیار ۲۴ ساعته درس',
      image: 'assets/student-ai.png',
      href: 'dashboard.html#/student',
    },
    {
      title: 'برنامه‌ریزی مطالعه',
      desc: 'مدیریت کارهای هفتگی، توضیحات هر درس و نمودار زنده پیشرفت.',
      tag: 'پیگیری دقیق پیشرفت',
      image: 'assets/student-planner.png',
      href: 'dashboard.html#/student/planner',
    },
    {
      title: 'گروه و پنل کلاس',
      desc: 'گفت‌وگوی کلاسی، پیوست فایل و دنبال کردن فعالیت دانش‌آموزان.',
      tag: 'همه‌ی کلاس‌ها در یک نگاه',
      image: 'assets/class.png',
      href: 'class.html',
    },
    {
      title: 'داشبورد روزانه معلم',
      desc: 'تمرین‌ها، اعلان‌ها و گزارش‌های مهم هر روز تدریس در یک نما.',
      tag: 'تمرین، اعلان، گزارش',
      image: 'assets/dashboard.png',
      href: 'dashboard.html',
    },
    {
      title: 'بازار پرسش و تمرین',
      desc: 'پرسش‌های درسی و تجربه‌های آموزشی معلم‌های سراسر کلاس‌یار.',
      tag: 'پاسخ شما، تجربه‌ی دیگران',
      image: 'assets/market.png',
      href: 'market.html',
    },
    {
      title: 'تخته هوشمند تدریس',
      desc: 'نوشتن فرمول‌ها، حل تمرین زنده و توضیح تصویری مفاهیم.',
      tag: 'تخته تعاملی کلاس',
      image: 'assets/board.png',
      href: 'board.html',
    },
  ],
  en: [
    {
      title: 'AI Study Tutor',
      desc: 'Step-by-step problem solving, concept explanations, and exam prep.',
      tag: '24/7 Learning Assistant',
      image: 'assets/student-ai.png',
      href: 'dashboard.html#/student',
    },
    {
      title: 'Study Planner',
      desc: 'Day-by-day weekly planning, multi-line notes, and live progress ring.',
      tag: 'Weekly Progress Tracking',
      image: 'assets/student-planner.png',
      href: 'dashboard.html#/student/planner',
    },
    {
      title: 'Class Group & Panel',
      desc: 'Classroom chat, file attachments, replies, and student activity in one view.',
      tag: 'All Classes at a Glance',
      image: 'assets/class.png',
      href: 'class.html',
    },
    {
      title: 'Teacher Dashboard',
      desc: 'Daily assignments, alerts, and key classroom insights organized cleanly.',
      tag: 'Practice, Alerts, Reports',
      image: 'assets/dashboard.png',
      href: 'dashboard.html',
    },
    {
      title: 'Q&A Market',
      desc: 'Browse subject questions and shared teaching insights across Klasyar.',
      tag: 'Shared Teaching Wisdom',
      image: 'assets/market.png',
      href: 'market.html',
    },
    {
      title: 'Smart Teaching Board',
      desc: 'Write formulas, walk through solutions live, and illustrate key concepts.',
      tag: 'Interactive Classroom Board',
      image: 'assets/board.png',
      href: 'board.html',
    },
  ],
};

function KitStepStack() {
  const [lang] = useLandingLang();
  const items = KIT_ITEMS[lang];
  const isFa = lang === 'fa';

  const steps: Step[] = items.map((item, i) => ({
    label: `${i + 1} / ${items.length}: ${item.title} — ${item.desc}`,
    content: (
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className="h-full w-full bg-[var(--step-bg,#ffffff)] text-[var(--step-ink,#333333)] [container-type:size] flex flex-col justify-between p-[6cqw]"
      >
        <div className="flex items-start justify-between gap-[3cqw]">
          <span className="text-[16cqw] leading-[0.82] font-bold tracking-tight text-[var(--step-accent,#3b82f6)]">
            {isFa
              ? String(i + 1).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])
              : String(i + 1).padStart(2, '0')}
          </span>
          <span
            className="text-[4cqw] font-semibold px-[3.8cqw] py-[1.4cqw] rounded-full"
            style={{
              background: 'var(--step-track, #e0f2fe)',
              color: 'var(--step-accent, #1e3a8a)',
            }}
          >
            {item.tag}
          </span>
        </div>

        <div className="my-[3cqw] w-full flex-1 min-h-0 overflow-hidden rounded-[4cqw] border border-black/10">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
            decoding="async"
            loading="eager"
          />
        </div>

        <div>
          <h3 className="text-[7.6cqw] leading-[1.2] font-bold">{item.title}</h3>
          <p className="mt-[1.8cqw] text-[4.5cqw] leading-[1.45] text-[var(--step-mute,#6b7280)]">
            {item.desc}
          </p>
          <span className="mt-[4cqw] flex gap-[1.5cqw]">
            {items.map((_, j) => (
              <span
                key={j}
                className="h-[1.3cqw] flex-1 rounded-full"
                style={{
                  background: j <= i ? 'var(--step-accent, #3b82f6)' : 'var(--step-track, rgba(59,130,246,0.16))',
                }}
              />
            ))}
          </span>
        </div>
      </div>
    ),
  }));

  return (
    <div className="w-full">
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className="mx-auto max-w-4xl px-6 pt-16 pb-8 text-center"
      >
        <h2 id="kit-title" className="m-text-2 text-[#333333]">
          {isFa ? 'ابزارهای واقعی برای دانش‌آموز و معلم.' : 'Real tools for students and teachers.'}
        </h2>
        <p className="mt-3 text-base text-[#6b7280] max-w-2xl mx-auto">
          {isFa
            ? 'با اسکرول، هر ابزار کلاس‌یار را ورق بزنید و پیش‌نمایش واقعی محیط یادگیری و تدریس را ببینید.'
            : 'Scroll through the deck to preview each Klasyar workspace for learning and teaching.'}
        </p>
        <div className="mt-6 flex justify-center">
          <a className="m-btn" href="dashboard.html">
            <span className="m-btn__label">{isFa ? 'دیدن داشبورد' : 'Open Dashboard'}</span>
            <span className="m-btn__disc" aria-hidden="true">
              {isFa ? (
                <ArrowLeft className="size-[18px]" aria-hidden="true" />
              ) : (
                <ArrowRight className="size-[18px]" aria-hidden="true" />
              )}
            </span>
          </a>
        </div>
      </div>

      <StepStack
        steps={steps}
        marquee={isFa ? 'ابزارهای کلاس‌یار' : 'Klasyar Tools'}
        length={4.2}
        aspect={1.16}
        radius={20}
        tint="#3b82f6"
        tintInk="#ffffff"
        curl={105}
        bounce={0.45}
        marqueeClassName="text-[clamp(4rem,11vw,10rem)] leading-none font-bold text-white/85"
      >
        <div className="absolute inset-0 bg-[#0f172a]" />
        <div className="absolute inset-x-[-20%] bottom-0 h-[70svh] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(59,130,246,0.42),rgba(59,130,246,0.12)_50%,transparent_80%)]" />
      </StepStack>
    </div>
  );
}

const FAQ_ITEMS = {
  fa: [
    {
      value: 'faq-1',
      q: 'آیا تخته هوشمند فقط برای درس ریاضی است؟',
      a: 'در نمونه‌ی فعلی روی معادله و تمرین ریاضی تمرکز داریم؛ اما ساختار صفحه برای توضیح مفهوم، نمودار و مراحل حل هم طراحی شده است. نمونه‌ی آن را در صفحه‌ی تخته بررسی کنید.',
    },
    {
      value: 'faq-2',
      q: 'برای ساخت نمونه‌سؤال چه چیزهایی لازم است؟',
      a: 'کافی است پایه، درس، مبحث، تعداد و درجه‌سختی را مشخص کنید. فرم نمونه‌سؤال‌ساز این انتخاب‌ها را کنار پیش‌نمایش سؤال‌ها و گزینه‌های خروجی نشان می‌دهد.',
    },
    {
      value: 'faq-3',
      q: 'آیا همه‌ی این ابزارها از هم جدا هستند؟',
      a: 'صفحه‌ی اصلی شما را مستقیم به هر ابزار می‌برد و داشبورد معلم و پنل دانش‌آموز جایی است که تصویر کلی‌تری از تمرین‌ها، اعلان‌ها و کلاس‌ها می‌بینید.',
    },
    {
      value: 'faq-4',
      q: 'آیا کلاس‌یار جای معلم را در تدریس می‌گیرد؟',
      a: 'نه. نقش معلم در انتخاب، بازبینی و تصمیم آموزشی حفظ می‌شود. هدف این صفحات کمک به آماده‌سازی مطالب، پاسخ سریع به دانش‌آموز و روشن‌تر شدن وضعیت کلاس است.',
    },
    {
      value: 'faq-5',
      q: 'چطور صفحه‌ها را امتحان کنم؟',
      a: 'از هر کارت ابزار یا از دکمه‌ی «ثبت‌نام و ورود» وارد شوید و محیط دانش‌آموز یا معلم را به‌صورت تعاملی امتحان کنید.',
    },
  ],
  en: [
    {
      value: 'faq-1',
      q: 'Is the smart board only for mathematics?',
      a: 'While the current demo highlights equations and math practice, the board is built for concept explanations, diagrams, and step-by-step walkthroughs across subjects.',
    },
    {
      value: 'faq-2',
      q: 'What do I need to generate practice questions?',
      a: 'Just pick the grade, subject, topic, question count, and difficulty level. The generator previews each question and solution immediately.',
    },
    {
      value: 'faq-3',
      q: 'Are these tools separate from each other?',
      a: 'The landing page links directly to each tool, while the Teacher Dashboard and Student Panel unite your classes, study plans, and Q&A in one workspace.',
    },
    {
      value: 'faq-4',
      q: 'Does Klasyar replace the teacher?',
      a: 'Never. Teachers always stay in control of selection, review, and instruction—Klasyar simply speeds up prep and supports students between lessons.',
    },
    {
      value: 'faq-5',
      q: 'How can I try the workspaces?',
      a: 'Click "Enter Class" or "Sign in / Register" to explore both the interactive Student and Teacher panels.',
    },
  ],
};

function FaqGlassAccordion() {
  const [lang] = useLandingLang();
  const items = FAQ_ITEMS[lang];

  return (
    <GlassAccordion
      glass={false}
      tint={0.86}
      optics={{
        tintColor: '#ffffff',
        borderColor: '#e5e7eb',
        borderAlpha: 0.9,
        borderWidth: 1,
        frostMix: 0.92,
      }}
      className="min-h-[430px] w-full"
    >
      <GlassAccordionList className="!w-full !items-stretch !gap-4">
        {items.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value} className="!w-full">
            <GlassAccordionTrigger className="!w-full !justify-start !px-7 !py-5 !text-[17px] sm:!text-[18px] !font-semibold !text-[#333333]">
              {item.q}
            </GlassAccordionTrigger>
            <GlassAccordionContent className="!w-full !max-w-none !text-[15.5px] !leading-8 !p-7 !text-[#4b5563]">
              <strong className="block text-[18px] font-bold text-[#333333] mb-2">{item.q}</strong>
              {item.a}
            </GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordionList>
    </GlassAccordion>
  );
}

function VisitGlassCard() {
  const [lang] = useLandingLang();
  const isFa = lang === 'fa';

  return (
    <GlassCard
      material="clear"
      tint={0.88}
      blur={14}
      optics={{
        tintColor: '#ffffff',
        borderColor: '#e5e7eb',
        borderAlpha: 0.85,
        borderWidth: 1,
        refraction: 1.05,
        saturation: 1.35,
      }}
      className="visit-glass-card"
    >
      <h2 id="visit-title" className="visit-title m-text-3">
        {isFa ? 'آماده‌اید یادگیری و تدریس را هوشمندانه‌تر کنید؟' : 'Ready to make teaching and learning smarter?'}
      </h2>
      <dl className="visit-details">
        <div>
          <dt className="m-text-5">{isFa ? 'دانش‌آموز' : 'Student'}</dt>
          <dd>
            {isFa ? (
              <>
                با <a className="m-link" href="/dashboard.html#/student">دستیار هوشمند و برنامه‌ریزی</a> درس‌ها را گام‌به‌گام مرور کنید.
              </>
            ) : (
              <>
                Review lessons step-by-step with the <a className="m-link" href="/dashboard.html#/student">AI Tutor & Study Planner</a>.
              </>
            )}
          </dd>
        </div>
        <div>
          <dt className="m-text-5">{isFa ? 'تدریس' : 'Teaching'}</dt>
          <dd>
            {isFa ? (
              <>
                با یادداشت یا معادله‌ی خودتان در <a className="m-link" href="board.html">تخته هوشمند</a> شروع کنید.
              </>
            ) : (
              <>
                Start with your notes or formulas on the <a className="m-link" href="board.html">Smart Board</a>.
              </>
            )}
          </dd>
        </div>
        <div>
          <dt className="m-text-5">{isFa ? 'ارزیابی' : 'Practice'}</dt>
          <dd>
            {isFa ? (
              <>
                <a className="m-link" href="generator.html">نمونه‌سؤال‌ساز</a> پایه، مبحث و سطح سختی را به انتخاب شما می‌سپارد.
              </>
            ) : (
              <>
                The <a className="m-link" href="generator.html">Question Generator</a> lets you choose grade, topic, and difficulty.
              </>
            )}
          </dd>
        </div>
        <div>
          <dt className="m-text-5">{isFa ? 'کلاس' : 'Classes'}</dt>
          <dd>
            {isFa ? (
              <>
                فعالیت و پیشرفت کلاس را در <a className="m-link" href="class.html">پنل کلاس</a> مرور کنید.
              </>
            ) : (
              <>
                Track activity and progress in the <a className="m-link" href="class.html">Class Panel</a>.
              </>
            )}
          </dd>
        </div>
      </dl>
      <div className="visit-actions">
        <a className="m-btn" href="/dashboard.html#/login">
          <span className="m-btn__label">{isFa ? 'ثبت‌نام و ورود' : 'Sign in / Register'}</span>
          <span className="m-btn__disc" aria-hidden="true">
            {isFa ? (
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
            ) : (
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            )}
          </span>
        </a>
        <a className="m-link visit-map" href="#kit">
          {isFa ? 'دیدن تمام ابزارها' : 'Explore all tools'}
        </a>
      </div>
    </GlassCard>
  );
}

const kitRoot = document.getElementById('kit-step-stack-root');
if (kitRoot) {
  ReactDOM.createRoot(kitRoot).render(
    <React.StrictMode>
      <KitStepStack />
    </React.StrictMode>
  );
}

const faqRoot = document.getElementById('faq-glass-root');
if (faqRoot) {
  ReactDOM.createRoot(faqRoot).render(
    <React.StrictMode>
      <FaqGlassAccordion />
    </React.StrictMode>
  );
}

const visitRoot = document.getElementById('visit-glass-root');
if (visitRoot) {
  ReactDOM.createRoot(visitRoot).render(
    <React.StrictMode>
      <VisitGlassCard />
    </React.StrictMode>
  );
}
