import React from 'react';
import ReactDOM from 'react-dom/client';
import { ArrowLeft } from '@untitledui/icons';
import { GlassCard } from './components/liquid-glass/glass-card';
import {
  GlassAccordion,
  GlassAccordionList,
  GlassAccordionItem,
  GlassAccordionTrigger,
  GlassAccordionContent,
} from './components/liquid-glass/glass-accordion';
import './css/landing-glass.css';

const FAQ_ITEMS = [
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
];

function FaqGlassAccordion() {
  return (
    <GlassAccordion className="min-h-[430px] w-full">
      <GlassAccordionList className="!w-full !items-stretch !gap-4">
        {FAQ_ITEMS.map((item) => (
          <GlassAccordionItem key={item.value} value={item.value} className="!w-full">
            <GlassAccordionTrigger className="!w-full !justify-start !px-7 !py-5 !text-[17px] sm:!text-[18px] !font-semibold">
              {item.q}
            </GlassAccordionTrigger>
            <GlassAccordionContent className="!w-full !max-w-none !text-[15.5px] !leading-8 !p-7">
              <strong className="block text-[18px] font-bold text-current mb-2">{item.q}</strong>
              {item.a}
            </GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordionList>
    </GlassAccordion>
  );
}

function VisitGlassCard() {
  return (
    <GlassCard
      material="clear"
      tint={0.84}
      blur={14}
      optics={{
        borderColor: '#ffffff',
        borderAlpha: 0.72,
        borderWidth: 1.2,
        refraction: 1.05,
        saturation: 1.35,
      }}
      className="visit-glass-card"
    >
      <h2 id="visit-title" className="visit-title m-text-3">
        آماده‌اید یادگیری و تدریس را هوشمندانه‌تر کنید؟
      </h2>
      <dl className="visit-details">
        <div>
          <dt className="m-text-5">دانش‌آموز</dt>
          <dd>
            با <a className="m-link" href="/dashboard.html#/student">دستیار هوشمند و برنامه‌ریزی</a> درس‌ها را گام‌به‌گام مرور کنید.
          </dd>
        </div>
        <div>
          <dt className="m-text-5">تدریس</dt>
          <dd>
            با یادداشت یا معادله‌ی خودتان در <a className="m-link" href="board.html">تخته هوشمند</a> شروع کنید.
          </dd>
        </div>
        <div>
          <dt className="m-text-5">ارزیابی</dt>
          <dd>
            <a className="m-link" href="generator.html">نمونه‌سؤال‌ساز</a> پایه، مبحث و سطح سختی را به انتخاب شما می‌سپارد.
          </dd>
        </div>
        <div>
          <dt className="m-text-5">کلاس</dt>
          <dd>
            فعالیت و پیشرفت کلاس را در <a className="m-link" href="class.html">پنل کلاس</a> مرور کنید.
          </dd>
        </div>
      </dl>
      <div className="visit-actions">
        <a className="m-btn" href="/dashboard.html#/login">
          <span className="m-btn__label">ثبت‌نام و ورود</span>
          <span className="m-btn__disc" aria-hidden="true">
            <ArrowLeft className="size-[18px]" aria-hidden="true" />
          </span>
        </a>
        <a className="m-link visit-map" href="#kit">
          دیدن تمام ابزارها
        </a>
      </div>
    </GlassCard>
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
