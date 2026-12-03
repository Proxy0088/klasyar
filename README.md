# کلاس‌یار | همراه هوشمند تدریس و یادگیری

**کلاس‌یار** یک پلتفرم آموزشی فارسی (کاملاً راست‌چین / RTL) برای **معلم‌ها** و **دانش‌آموزان** است که با **React 19**، **Vite 6**، **Tailwind CSS v4**، کامپوننت‌های **Liquid Glass (WebGL)** و انیمیشن‌های **GSAP** و **transitions.dev** طراحی و پیاده‌سازی شده است.

---

## امکانات اصلی

### ۱. صفحه اصلی لندینگ (`index.html`)
- نوار ناوبری شیشه‌ای (**Liquid Glass**) با دکمه‌های واکنش‌گرا
- شیدرهای پس‌زمینه WebGL در بخش معرفی و امکانات
- بخش «کلاس‌یار چطور کار می‌کند» (`#how`) با راست‌چینی کامل و ترنزیشن اسکرول **GSAP + ScrollTrigger**
- بخش پرسش‌های متداول (`#faq`) با آکاردئون شیشه‌ای (`GlassAccordion`) و کارت شروع شیشه‌ای (`GlassCard`)

### ۲. پنل دانش‌آموز (`dashboard.html#/student`)
- **دستیار هوشمند AI (`StudentAIChat.jsx`):**
  - هیرو تعاملی نقطه‌ای «کلاس‌یار» با کامپوننت **`Particles`** (واکنش به ماوس، موج ضربه و محوشدگی نرم زیر کادر چت)
  - تاریخچه گفت‌وگوها با طراحی الهام‌گرفته از Apple Design
- **برنامه‌ریزی مطالعه (`StudentPlanner.jsx`):**
  - برنامه‌ریزی هفتگی روزبه‌روز (`شنبه` تا `جمعه`) بالای فرم افزودن برنامه
  - افزودن برنامه جدید با انتخاب درس (`GlassSelect`) و دکمه شیشه‌ای (`GlassActionButton`) به همراه لرزش خطا برای ورودی خالی
  - مرتب‌سازی کارها با کشیدن (Drag Reorder)
  - ویرایش عنوان کار با آیکون مداد و افزودن/ویرایش **توضیحات چندخطی راست‌چین** زیر عنوان هر کار
  - نمودار پیشرفت دایره‌ای (`RadialProgress`) و ذخیره خودکار در `localStorage`
- **پرسش از معلم‌ها (`StudentTeachersQA.jsx`):**
  - حالت خالی (`Empty State`) با الهام از `@reui/c-empty-17`
  - مودال انیمیشنی ثبت و ویرایش پرسش (انتخاب پایه و درس با `GlassSelect`، عنوان، توضیحات چندخطی و دکمه `GlassActionButton`)
  - فیلتر درس‌ها با `GlassTabs`، جست‌وجو با `GlassSearch` و انتخاب بازه زمانی با تقویم (`Calendar` + انیمیشن `.t-dropdown-morph`)
  - کارت‌های رنگی متمایز برای پرسش‌ها، کارت آبی برند برای آخرین سؤال با `GlassCard`، منوی شیشه‌ای (`GlassMenu`) برای ویرایش/حذف و دیالوگ تأیید حذف (`GlassDialog`)
- **گروه کلاسی (`StudentClassGroup.jsx`)**

### ۳. پنل معلم (`dashboard.html`)
- **داشبورد روزانه معلم (`Dashboard.jsx`)**
- **کلاس‌های من (`Classes.jsx`)**
- **تخته هوشمند (`Board.jsx`)**
- **نمونه‌سؤال‌ساز (`Generator.jsx`)**
- **بازار پرسش (`Market.jsx`)**

### ۴. جست‌وجوی سراسری و احراز هویت
- پنجره جست‌وجوی سریع در هدر (`ModalSearch.jsx`) با **`GlassSearch`** چندلایه (صفحه‌ها، درس‌ها، جست‌وجوهای اخیر و پرسش‌ها؛ پشتیبانی از `Esc` و دکمه ضربدر برای خروج از دسته‌بندی)
- صفحه ورود و ثبت‌نام (`Login.jsx`)
- پشتیبانی کامل از **تم روشن و تاریک**

---

## تکنولوژی‌ها و کتابخانه‌ها

- **Frontend:** React 19, React Router DOM v7, Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/forms`), فونت فارسی `DanaVF` (وزن `DemiBold`) با فالبک `Vazirmatn`
- **Liquid Glass UI:** `@ui-sdk/core`, `@ui-sdk/react`, `liquid-gl`
- **Motion & Animation:** GSAP (`ScrollTrigger`), `motion`, و توکن‌های CSS `transitions.dev`
- **Icons & UI:** `@untitledui/icons`, `lucide-react`, `@radix-ui/react-popover`, `react-day-picker`, `chart.js`, `three`

---

## نصب و اجرای محلی

```bash
# نصب وابستگی‌ها
npm install

# اجرای سرور توسعه
npm run dev

# ساخت نسخه نهایی (Production Build)
npm run build
```

---

## ساختار پوشه‌ها

```text
├── index.html                  # صفحه اصلی لندینگ
├── dashboard.html              # نقطه ورود اپلیکیشن داشبورد
├── src/
│   ├── App.jsx                 # مسیریابی پنل معلم، دانش‌آموز و ورود
│   ├── css/                    # استایل‌های اصلی، تم و انیمیشن‌ها
│   ├── components/
│   │   ├── liquid-glass/       # کامپوننت‌های Liquid Glass (Button, Card, Menu, Dialog, Search, Select, Tabs, Accordion)
│   │   ├── ui/                 # Particles، Calendar، Popover، RadialProgress، SkeletonReveal
│   │   └── ModalSearch.jsx     # مودال جست‌وجوی سراسری هدر
│   ├── partials/               # Header و اجزای مشترک داشبورد
│   └── pages/                  # صفحات معلم و student/*
└── assets/                     # تصاویر و فایل‌های استاتیک
```
