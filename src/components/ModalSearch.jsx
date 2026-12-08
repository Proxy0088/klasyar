import React, { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { BookOpen01, Clock, HelpCircle, Grid01 } from '@untitledui/icons';
import Transition from '../utils/Transition';
import { GlassSearch } from './liquid-glass/glass-search';

function ModalSearch({
  id,
  modalOpen,
  setModalOpen,
  mode = 'teacher',
  onTabChange,
}) {
  const modalContent = useRef(null);
  const navigate = useNavigate();

  // Close on click outside (ignore nodes detached during inner button clicks like removing a category tag)
  useEffect(() => {
    const clickHandler = (e) => {
      const target = e.target;
      if (
        !modalOpen ||
        !modalContent.current ||
        !target ||
        !target.isConnected ||
        modalContent.current.contains(target)
      ) {
        return;
      }
      setModalOpen(false);
    };
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  }, [modalOpen, setModalOpen]);

  // Close on Escape (only if GlassSearch didn't already consume Escape to clear a tag or query)
  useEffect(() => {
    const keyHandler = (e) => {
      if (!modalOpen || e.key !== 'Escape' || e.defaultPrevented) return;
      setModalOpen(false);
    };
    document.addEventListener('keydown', keyHandler);
    return () => document.removeEventListener('keydown', keyHandler);
  }, [modalOpen, setModalOpen]);

  // Auto-focus the GlassSearch input when the modal opens
  useEffect(() => {
    if (!modalOpen) return;
    const timer = window.setTimeout(() => {
      const input = modalContent.current?.querySelector('input');
      input?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [modalOpen]);

  const layers = useMemo(() => {
    const pageItems =
      mode === 'student'
        ? [
            { value: 'tab:ai', label: 'دستیار هوشمند AI', description: 'حل گام‌به‌گام تمرین و رفع اشکال درسی', keywords: ['ai', 'هوش مصنوعی', 'چت'] },
            { value: 'tab:classes', label: 'گروه کلاسی', description: 'اعلان‌ها، تکالیف و برنامه کلاس', keywords: ['کلاس', 'تکلیف'] },
            { value: 'tab:qa', label: 'پرسش از معلم‌ها', description: 'ثبت سؤال درسی و مشاهده پاسخ دبیران', keywords: ['سؤال', 'پرسش', 'معلم'] },
            { value: 'tab:planner', label: 'برنامه‌ریزی مطالعه', description: 'برنامه هفتگی، کارهای روزانه و نمودار پیشرفت', keywords: ['برنامه', 'هفتگی'] },
          ]
        : [
            { value: 'tab:dashboard', label: 'داشبورد معلم', description: 'نمای کلی کلاس‌ها و فعالیت‌های اخیر', keywords: ['داشبورد', 'معلم'] },
            { value: 'tab:classes', label: 'کلاس‌های من', description: 'مدیریت دانش‌آموزان و کلاس‌ها', keywords: ['کلاس'] },
            { value: 'tab:board', label: 'تخته هوشمند', description: 'تدریس تعاملی و نوشتن فرمول‌ها', keywords: ['تخته'] },
            { value: 'tab:generator', label: 'نمونه‌سؤال‌ساز', description: 'تولید آزمون و تمرین بر اساس پایه و مبحث', keywords: ['سؤال', 'آزمون'] },
            { value: 'tab:market', label: 'بازار پرسش', description: 'پرسش‌ها و پاسخ‌های مشترک معلمان', keywords: ['بازار'] },
          ];

    const subjectItems = [
      { value: 'subj:math', label: 'ریاضی ۲ — مشتق و کاربرد مشتق', description: 'پایه یازدهم · فصل ۳', keywords: ['ریاضی', 'مشتق'] },
      { value: 'subj:physics', label: 'فیزیک ۳ — حرکت و دینامیک', description: 'پایه دوازدهم · فصل ۲', keywords: ['فیزیک', 'حرکت'] },
      { value: 'subj:chem', label: 'شیمی — ساختار اتم و شیمی آلی', description: 'پایه دهم و دوازدهم', keywords: ['شیمی'] },
      { value: 'subj:geom', label: 'هندسه ۱ — هندسه تحلیلی', description: 'پایه دهم و یازدهم', keywords: ['هندسه'] },
    ];

    const recentItems = [
      { value: 'rec:1', label: 'حل تمرین مشتق توابع مرکب', description: 'جست‌وجوی اخیر · ریاضی ۲', keywords: ['مشتق', 'تمرین'] },
      { value: 'rec:2', label: 'خلاصه فصل ۲ فیزیک — حرکت', description: 'جست‌وجوی اخیر · فیزیک ۳', keywords: ['فیزیک', 'خلاصه'] },
      { value: 'rec:3', label: 'برنامه مرور امتحان میان‌ترم', description: 'جست‌وجوی اخیر · برنامه‌ریزی', keywords: ['امتحان', 'مرور'] },
    ];

    const questionItems = [
      { value: 'qa:1', label: 'تفاوت پیوستگی در یک نقطه با داشتن حد چیست؟', description: 'پرسش از معلم‌ها · ریاضی', keywords: ['پیوستگی', 'حد'] },
      { value: 'qa:2', label: 'چطور جهت نیروی اصطکاک ایستایی را تشخیص دهیم؟', description: 'پرسش از معلم‌ها · فیزیک', keywords: ['اصطکاک', 'نیرو'] },
    ];

    return [
      { value: 'pages', label: 'صفحه‌ها', icon: <Grid01 className="size-4" />, items: pageItems },
      { value: 'subjects', label: 'درس‌ها', icon: <BookOpen01 className="size-4" />, items: subjectItems },
      { value: 'recent', label: 'اخیر', icon: <Clock className="size-4" />, items: recentItems },
      { value: 'questions', label: 'پرسش‌ها', icon: <HelpCircle className="size-4" />, items: questionItems },
    ];
  }, [mode]);

  const handleAction = (item) => {
    if (item.value.startsWith('tab:')) {
      const tabId = item.value.replace('tab:', '');
      if (onTabChange) {
        onTabChange(tabId);
      } else {
        navigate(mode === 'student' ? '/student' : '/');
      }
    } else if (item.value.startsWith('qa:') || item.value.startsWith('subj:')) {
      if (onTabChange) {
        onTabChange(mode === 'student' ? 'qa' : 'generator');
      }
    } else if (item.value.startsWith('rec:')) {
      if (onTabChange) {
        onTabChange(mode === 'student' ? 'ai' : 'dashboard');
      }
    }
    setModalOpen(false);
  };

  return createPortal(
    <>
      {/* Modal backdrop */}
      <Transition
        className="fixed inset-0 bg-gray-950/40 backdrop-blur-xs z-50 transition-opacity"
        show={modalOpen}
        enter="transition ease-out duration-200"
        enterStart="opacity-0"
        enterEnd="opacity-100"
        leave="transition ease-out duration-150"
        leaveStart="opacity-100"
        leaveEnd="opacity-0"
        aria-hidden="true"
      />
      {/* Liquid Glass Search Modal */}
      <Transition
        id={id}
        className="fixed inset-0 z-50 overflow-visible flex items-start pt-20 sm:pt-24 justify-center px-4 sm:px-6"
        role="dialog"
        aria-modal="true"
        aria-label="جست‌وجوی سریع در کلاس‌یار"
        show={modalOpen}
        enter="transition ease-out duration-200"
        enterStart="opacity-0 translate-y-2"
        enterEnd="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveStart="opacity-100 translate-y-0"
        leaveEnd="opacity-0 translate-y-2"
      >
        <div
          ref={modalContent}
          dir="ltr"
          className="w-full max-w-xl"
        >
          {modalOpen && (
            <GlassSearch
              arrive
              label="جست‌وجو در کلاس‌یار"
              placeholder="جست‌وجوی صفحه، درس، مبحث یا پرسش..."
              layers={layers}
              layersAfter={400}
              onAction={handleAction}
              empty="موردی یافت نشد."
              className="!w-full"
            />
          )}
        </div>
      </Transition>
    </>,
    document.body
  );
}

export default ModalSearch;
