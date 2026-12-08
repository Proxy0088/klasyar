import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Menu01,
  SearchLg,
  BookOpen01,
  CheckCircle,
  Bell01,
  Users01,
  ArrowRight,
} from '@untitledui/icons';
import {
  Pencil,
  Trash2,
  SendHorizontal,
  Reply,
  X,
  Check,
  CheckCheck,
  CalendarDays,
  Sparkles,
  Paperclip,
  Download,
  Maximize2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
import { ChatMessageSkeleton } from '../../components/ui/chat-message-skeleton';
import { GlassCard } from '../../components/liquid-glass/glass-card';
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  formatPersianFileSize,
  getAttachmentExt,
  getAttachmentIconComponent,
  isImageAttachment,
} from '../../components/ui/attachment';

import avatarTeacher1 from '../../images/user-36-05.jpg';
import avatarStudent1 from '../../images/user-36-06.jpg';
import avatarStudent2 from '../../images/user-36-07.jpg';
import avatarTeacher2 from '../../images/user-36-08.jpg';
import avatarStudent3 from '../../images/user-36-09.jpg';
import avatarMe from '../../images/user-avatar-32.png';
import sampleMathBoardImg from '../../../assets/board.png';

const STORAGE_KEY = 'klasyar-student-class-chat-v2';
const LEGACY_STORAGE_KEY = 'klasyar-student-class-chat-v1';
const CURRENT_USER = {
  id: 'me',
  name: 'سارا رضایی',
  role: 'شما',
  avatar: avatarMe,
  initials: 'سر',
};

const SENDER_DIRECTORY = {
  t_mohammadi: {
    id: 't_mohammadi',
    name: 'استاد محمدی',
    role: 'معلم',
    avatar: avatarTeacher1,
    initials: 'ام',
    tone: 'text-[#3b82f6] dark:text-[#60a5fa]',
  },
  s_ali: {
    id: 's_ali',
    name: 'علی حسینی',
    role: 'هم‌کلاسی',
    avatar: avatarStudent1,
    initials: 'عح',
    tone: 'text-[#2E6F5E] dark:text-[#7BC1AE]',
  },
  s_maryam: {
    id: 's_maryam',
    name: 'مریم کاظمی',
    role: 'هم‌کلاسی',
    avatar: avatarStudent2,
    initials: 'مک',
    tone: 'text-amber-700 dark:text-amber-300',
  },
  t_karimi: {
    id: 't_karimi',
    name: 'استاد کریمی',
    role: 'معلم',
    avatar: avatarTeacher2,
    initials: 'اک',
    tone: 'text-[#3b82f6] dark:text-[#60a5fa]',
  },
  s_parsa: {
    id: 's_parsa',
    name: 'پارسا نیک‌فر',
    role: 'هم‌کلاسی',
    avatar: avatarStudent3,
    initials: 'پن',
    tone: 'text-sky-700 dark:text-sky-300',
  },
  t_ahmadi: {
    id: 't_ahmadi',
    name: 'استاد احمدی',
    role: 'معلم',
    avatar: avatarTeacher1,
    initials: 'اا',
    tone: 'text-[#3b82f6] dark:text-[#60a5fa]',
  },
  t_razavi: {
    id: 't_razavi',
    name: 'استاد رضوی',
    role: 'معلم',
    avatar: avatarTeacher2,
    initials: 'ار',
    tone: 'text-[#3b82f6] dark:text-[#60a5fa]',
  },
  t_nouri: {
    id: 't_nouri',
    name: 'استاد نوری',
    role: 'معلم',
    avatar: avatarStudent2,
    initials: 'ان',
    tone: 'text-[#3b82f6] dark:text-[#60a5fa]',
  },
  t_sharifi: {
    id: 't_sharifi',
    name: 'استاد شریفی',
    role: 'معلم',
    avatar: avatarTeacher1,
    initials: 'اش',
    tone: 'text-[#3b82f6] dark:text-[#60a5fa]',
  },
  me: {
    ...CURRENT_USER,
    tone: 'text-white/90',
  },
};

const INITIAL_GROUPS = [
  {
    id: 'g1',
    name: 'یازدهم ۱ — ریاضی ۲',
    shortCode: 'ر۲',
    avatarBg: 'bg-[#3b82f6] text-white',
    teacher: 'استاد محمدی',
    code: 'K11-4281',
    membersCount: 28,
    unreadCount: 2,
    notices: [
      { id: 'n1', title: 'آزمون میان‌ترم فصل مشتق', date: 'شنبه ۱۵ آذر', status: 'مهم' },
      { id: 'n2', title: 'تحویل تمرین سری سوم (۱۰ سؤال)', date: 'تا سه‌شنبه', status: 'تکلیف' },
    ],
    members: ['t_mohammadi', 'me', 's_ali', 's_maryam', 's_parsa'],
    messages: [
      {
        id: 'm101',
        senderId: 't_mohammadi',
        time: '۱۰:۲۸',
        text: 'سلام بچه‌ها، فایل حل تشریحی تمرین‌های جلسه قبل رو اینجا هم گذاشتم تا راحت‌تر مرور کنید.',
        attachments: [
          {
            id: 'att-m101-1',
            kind: 'file',
            name: 'حل-تشریحی-تمرین-مشتق.pdf',
            ext: 'PDF',
            size: 428032,
            mime: 'application/pdf',
            sampleContent:
              'کلاس‌یار — یازدهم ۱ (ریاضی ۲)\nفایل حل تشریحی تمرین‌های فصل مشتق و قاعده زنجیره‌ای\nمدرس: استاد محمدی\n',
          },
        ],
      },
      {
        id: 'm102',
        senderId: 't_mohammadi',
        time: '۱۰:۳۰',
        text: 'اگر توی سؤال‌های قاعده زنجیره‌ای ابهامی دارید همین‌جا بپرسید تا قبل از امتحان جمع‌بندی کنیم.',
      },
      {
        id: 'm103',
        senderId: 'me',
        isMe: true,
        time: '۱۰:۳۶',
        text: 'ممنون استاد! توی سؤال ۴ بخش زنجیره‌ای، وقتی توان منفی داریم اول باید تابع رو ساده کنیم؟',
      },
      {
        id: 'm104',
        senderId: 'me',
        isMe: true,
        time: '۱۰:۳۷',
        text: 'من یک بار با تبدیل به توان کسری حل کردم ولی جواب نهایی با کلید یک علامت اختلاف داشت.',
        attachments: [
          {
            id: 'att-m104-1',
            kind: 'image',
            name: 'سؤال-۴-قاعده-زنجیره‌ای.png',
            ext: 'PNG',
            size: 217088,
            mime: 'image/png',
            url: sampleMathBoardImg,
          },
        ],
      },
      {
        id: 'm105',
        senderId: 's_ali',
        time: '۱۰:۴۲',
        text: 'سارا منم دقیقاً سر همون علامت منفی داخل پرانتز گیر کرده بودم، مشتق عبارت درونی ضریب ۲- میده.',
      },
      {
        id: 'm106',
        senderId: 's_maryam',
        time: '۱۰:۴۵',
        text: 'آره دقیقاً! اگر اول عبارت زیر رادیکال رو به صورت توان بنویسی و بعد مشتق درونی رو ضرب کنی، علامتش درست درمیاد.',
      },
    ],
  },
  {
    id: 'g2',
    name: 'دوازدهم ۳ — فیزیک ۳',
    shortCode: 'ف۳',
    avatarBg: 'bg-[#2E6F5E] text-white',
    teacher: 'استاد کریمی',
    code: 'K12-9012',
    membersCount: 27,
    unreadCount: 1,
    notices: [
      { id: 'n3', title: 'مرور فصل حرکت و دینامیک', date: 'چهارشنبه', status: 'اطلاعیه' },
    ],
    members: ['t_karimi', 'me', 's_parsa', 's_ali'],
    messages: [
      {
        id: 'm201',
        senderId: 't_karimi',
        time: 'دیروز، ۱۸:۱۰',
        text: 'نمودارهای سرعت-زمان صفحه ۴۲ رو حتماً قبل از کلاس فردا مرور کنید.',
      },
      {
        id: 'm202',
        senderId: 's_parsa',
        time: 'دیروز، ۱۸:۲۵',
        text: 'استاد تمرین‌های آخر فصل هم برای جلسه فردا لازمه یا هفته بعد؟',
      },
      {
        id: 'm203',
        senderId: 't_karimi',
        time: 'دیروز، ۱۸:۳۲',
        text: 'سؤال‌های ۱ تا ۵ برای فردا، بقیه برای جلسه یکشنبه.',
      },
      {
        id: 'm204',
        senderId: 'me',
        isMe: true,
        time: 'دیروز، ۱۹:۰۵',
        text: 'چشم استاد، تمرین‌های ۱ تا ۵ رو آماده می‌کنم.',
      },
    ],
  },
  {
    id: 'g3',
    name: 'دهم ۲ — هندسه ۱',
    shortCode: 'ه۱',
    avatarBg: 'bg-gray-700 text-white',
    teacher: 'استاد احمدی',
    code: 'K10-7753',
    membersCount: 26,
    unreadCount: 0,
    notices: [
      { id: 'n4', title: 'تکلیف قضیه تالس و تشابه', date: 'پنج‌شنبه', status: 'تکلیف' },
    ],
    members: ['t_ahmadi', 'me', 's_maryam'],
    messages: [
      {
        id: 'm301',
        senderId: 't_ahmadi',
        time: '۲ روز پیش',
        text: 'تکلیف قضیه تالس تا آخر هفته تمدید شد تا همه فرصت کافی داشته باشید.',
      },
      {
        id: 'm302',
        senderId: 'me',
        isMe: true,
        time: '۲ روز پیش',
        text: 'خیلی ممنون استاد، اثبات مثال آخر کتاب رو هم توی کلاس مرور می‌کنیم؟',
      },
    ],
  },
  {
    id: 'g4',
    name: 'یازدهم ۱ — شیمی ۲',
    shortCode: 'ش۲',
    avatarBg: 'bg-sky-700 text-white',
    teacher: 'استاد رضوی',
    code: 'K11-3190',
    membersCount: 29,
    unreadCount: 3,
    notices: [
      { id: 'n5', title: 'آزمایشگاه تیتراسیون اسید و باز', date: 'دوشنبه ۱۷ آذر', status: 'مهم' },
    ],
    members: ['t_razavi', 'me', 's_ali', 's_maryam'],
    messages: [
      {
        id: 'm401',
        senderId: 't_razavi',
        time: '۰۹:۱۵',
        text: 'گزارش کار آزمایشگاه دوشنبه باید شامل جدول داده‌ها و محاسبه مولاریته باشه.',
        attachments: [
          {
            id: 'att-m401-1',
            kind: 'file',
            name: 'فرمت-جدول-تیتراسیون.xlsx',
            ext: 'XLSX',
            size: 188416,
            mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            sampleContent:
              'کلاس‌یار — یازدهم ۱ (شیمی ۲)\nفرمت جدول داده‌های آزمایشگاه تیتراسیون اسید و باز\n',
          },
        ],
      },
      {
        id: 'm402',
        senderId: 's_maryam',
        time: '۰۹:۲۲',
        text: 'بچه‌ها کسی فرمت جدول گزارش کار رو داره اینجا بفرسته؟',
      },
    ],
  },
  {
    id: 'g5',
    name: 'یازدهم ۱ — زیست‌شناسی',
    shortCode: 'ز۲',
    avatarBg: 'bg-emerald-700 text-white',
    teacher: 'استاد نوری',
    code: 'K11-6044',
    membersCount: 28,
    unreadCount: 0,
    notices: [],
    members: ['t_nouri', 'me', 's_parsa'],
    messages: [
      {
        id: 'm501',
        senderId: 't_nouri',
        time: '۳ روز پیش',
        text: 'نکات شکل‌های فصل تنظیم عصبی رو با دقت خلاصه‌نویسی کنید.',
      },
    ],
  },
  {
    id: 'g6',
    name: 'کارگاه حل تمرین المپیاد',
    shortCode: 'ال',
    avatarBg: 'bg-amber-700 text-white',
    teacher: 'استاد شریفی',
    code: 'OLY-204',
    membersCount: 16,
    unreadCount: 0,
    notices: [
      { id: 'n6', title: 'ارسال پاسخ سؤالات ترکیبیات هفته چهارم', date: 'جمعه ۲۱ آذر', status: 'تکلیف' },
    ],
    members: ['t_sharifi', 'me', 's_ali', 's_parsa'],
    messages: [
      {
        id: 'm601',
        senderId: 't_sharifi',
        time: 'هفته پیش',
        text: 'مجموعه سؤالات اصل لانه‌کبوتری آماده است. ایده‌های خودتون رو همین‌جا به اشتراک بذارید.',
      },
      {
        id: 'm602',
        senderId: 's_ali',
        time: 'هفته پیش',
        text: 'سؤال ۳ با افراز جدول به بلوک‌های ۲×۲ خیلی سریع حل میشه!',
      },
    ],
  },
];

const SEEDED_ATTACHMENTS_BY_MSG_ID = {
  m101: INITIAL_GROUPS[0].messages[0].attachments,
  m104: INITIAL_GROUPS[0].messages[3].attachments,
  m401: INITIAL_GROUPS[3].messages[0].attachments,
};

function loadGroups() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const parsedLegacy = JSON.parse(legacy);
      if (Array.isArray(parsedLegacy) && parsedLegacy.length > 0) {
        return parsedLegacy.map((g) => ({
          ...g,
          messages: (g.messages || []).map((m) =>
            !m.attachments?.length && SEEDED_ATTACHMENTS_BY_MSG_ID[m.id]
              ? { ...m, attachments: SEEDED_ATTACHMENTS_BY_MSG_ID[m.id] }
              : m
          ),
        }));
      }
    }
  } catch {}
  return INITIAL_GROUPS;
}

function getMessagePreviewText(msg) {
  if (!msg) return '';
  if (msg.text?.trim()) return msg.text.trim();
  const atts = msg.attachments || [];
  if (atts.length === 0) return '';
  const images = atts.filter((a) => a.kind === 'image');
  if (images.length === atts.length) {
    return images.length > 1
      ? `${new Intl.NumberFormat('fa-IR').format(images.length)} تصویر پیوست`
      : `تصویر: ${images[0].name}`;
  }
  return atts.length > 1
    ? `${new Intl.NumberFormat('fa-IR').format(atts.length)} فایل پیوست`
    : `فایل: ${atts[0].name}`;
}

function compressImageFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve(URL.createObjectURL(file));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result || file.size <= 350 * 1024 || file.type === 'image/svg+xml' || file.type === 'image/gif') {
        resolve(result || URL.createObjectURL(file));
        return;
      }
      const img = new window.Image();
      img.onload = () => {
        const maxSide = 1280;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.84));
        } catch {
          resolve(result);
        }
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

async function readFileAsAttachment(file) {
  const isImage = isImageAttachment(file.type, file.name);
  const ext = getAttachmentExt(file.name, file.type);
  let url = '';

  if (isImage) {
    url = await compressImageFile(file);
  } else if (file.size <= 512 * 1024) {
    url = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => resolve(URL.createObjectURL(file));
      reader.readAsDataURL(file);
    });
  } else {
    url = URL.createObjectURL(file);
  }

  return {
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    kind: isImage ? 'image' : 'file',
    name: file.name,
    ext,
    size: file.size,
    mime: file.type || 'application/octet-stream',
    url,
  };
}

function downloadAttachment(att) {
  if (!att) return;
  const link = document.createElement('a');
  let objectUrlToRevoke = null;

  if (att.url) {
    link.href = att.url;
  } else {
    const content =
      att.sampleContent ||
      `کلاس‌یار — فایل پیوست: ${att.name}\nفرمت: ${att.ext || 'FILE'}\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    objectUrlToRevoke = URL.createObjectURL(blob);
    link.href = objectUrlToRevoke;
  }

  link.download = att.name || 'attachment';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (objectUrlToRevoke) {
    window.setTimeout(() => URL.revokeObjectURL(objectUrlToRevoke), 1000);
  }
}

function getCurrentPersianTime() {
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  } catch {
    return 'الان';
  }
}

function getSenderInfo(senderId) {
  return (
    SENDER_DIRECTORY[senderId] || {
      id: senderId,
      name: 'کاربر کلاس',
      role: 'هم‌کلاسی',
      avatar: null,
      initials: 'ک',
      tone: 'text-gray-700 dark:text-gray-200',
    }
  );
}

function UserAvatar({ sender, size = 'md' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const dim = size === 'sm' ? 'w-8 h-8 text-[11px]' : 'w-9 h-9 text-xs';

  if (sender.avatar && !imgFailed) {
    return (
      <img
        src={sender.avatar}
        alt={sender.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${dim} rounded-full object-cover ring-2 ring-white dark:ring-gray-800 shadow-xs shrink-0 select-none`}
      />
    );
  }

  return (
    <div
      aria-label={sender.name}
      className={`${dim} rounded-full shrink-0 flex items-center justify-center font-bold select-none ring-2 ring-white dark:ring-gray-800 ${
        sender.id === 'me'
          ? 'bg-[#3b82f6] text-white'
          : sender.role === 'معلم'
            ? 'bg-[#3b82f6]/15 text-[#3b82f6] dark:bg-[#3b82f6]/30 dark:text-[#bfdbfe]'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'
      }`}
    >
      {sender.initials}
    </div>
  );
}

function ChatMessageRow({
  message,
  sender,
  isFirstInGroup,
  isLastInGroup,
  isMenuOpen,
  onMenuOpenChange,
  onEdit,
  onDeleteRequest,
  onReply,
  onPreviewImage,
  onDownloadAttachment,
  highlightQuery,
  index,
}) {
  const isMe = Boolean(message.isMe || message.senderId === 'me');
  const [pressing, setPressing] = useState(false);
  const [anchorPos, setAnchorPos] = useState({ x: 24, y: 18 });
  const stackRef = useRef(null);
  const holdTimerRef = useRef(null);
  const pointerStartRef = useRef(null);
  const longPressFiredRef = useRef(false);

  const attachments = message.attachments || [];
  const imageAttachments = attachments.filter((att) => att.kind === 'image');
  const fileAttachments = attachments.filter((att) => att.kind !== 'image');
  const hasTextBubble = Boolean(message.text?.trim() || message.replyTo);

  const clearHold = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setPressing(false);
    pointerStartRef.current = null;
  };

  useEffect(() => clearHold, []);

  const captureAnchorFromPointer = (clientX, clientY) => {
    const el = stackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(12, Math.min(rect.width - 24, clientX - rect.left - 6));
    const y = Math.max(8, Math.min(rect.height - 20, clientY - rect.top - 6));
    setAnchorPos({ x, y });
  };

  const handlePointerDown = (e) => {
    if (!isMe) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest('button, a')) return;

    longPressFiredRef.current = false;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    captureAnchorFromPointer(e.clientX, e.clientY);
    setPressing(true);

    holdTimerRef.current = window.setTimeout(() => {
      longPressFiredRef.current = true;
      setPressing(false);
      onMenuOpenChange(true);
    }, 340);
  };

  const handlePointerMove = (e) => {
    if (!pointerStartRef.current) return;
    const dx = Math.abs(e.clientX - pointerStartRef.current.x);
    const dy = Math.abs(e.clientY - pointerStartRef.current.y);
    if (dx > 8 || dy > 8) clearHold();
  };

  const handleContextMenu = (e) => {
    if (!isMe) return;
    e.preventDefault();
    clearHold();
    captureAnchorFromPointer(e.clientX, e.clientY);
    onMenuOpenChange(true);
  };

  const handleStackClick = (e) => {
    if (longPressFiredRef.current) {
      e.preventDefault();
      e.stopPropagation();
      longPressFiredRef.current = false;
    }
  };

  const query = highlightQuery.trim().toLowerCase();
  const isHighlighted =
    Boolean(query) &&
    ((message.text || '').toLowerCase().includes(query) ||
      attachments.some((att) => (att.name || '').toLowerCase().includes(query)));

  // Sharp bottom-left corner (rounded-bl-none) strictly on the very last visual block of a sender's burst
  const bubbleIsLastBlock = isLastInGroup && fileAttachments.length === 0;
  const bubbleRadius = bubbleIsLastBlock ? 'rounded-2xl rounded-bl-none' : 'rounded-2xl';
  const attachmentTone = isMe ? 'brand' : 'default';

  const renderMetaFooter = (extraClass = '') => (
    <div
      className={`flex items-center justify-end gap-1.5 text-[10.5px] tabular-nums ${
        isMe ? 'text-white/75' : 'text-gray-400 dark:text-gray-400'
      } ${extraClass}`}
    >
      {message.edited && (
        <>
          <span>ویرایش‌شده</span>
          <span aria-hidden="true">·</span>
        </>
      )}
      <span>{message.time}</span>
      {isMe && <CheckCheck className="size-3.5 text-white/85 shrink-0" />}
    </div>
  );

  const messageStack = (
    <div
      ref={stackRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={clearHold}
      onPointerLeave={clearHold}
      onPointerCancel={clearHold}
      onContextMenu={handleContextMenu}
      onClick={handleStackClick}
      onDoubleClick={(e) => {
        if (!e.target.closest('button, a')) onReply(message, sender);
      }}
      title={isMe ? 'برای ویرایش یا حذف، روی پیام نگه دارید' : 'دوبار کلیک برای پاسخ'}
      className={`relative flex flex-col items-start gap-1.5 min-w-0 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        pressing ? 'scale-[0.98] brightness-[0.97]' : 'scale-100'
      } ${isMe ? 'select-none' : ''}`}
    >
      {/* Invisible Liquid Glass ghost anchor positioned directly on the message stack */}
      {isMe && (
        <div
          dir="ltr"
          aria-hidden="true"
          style={{ left: `${anchorPos.x}px`, top: `${anchorPos.y}px` }}
          className="absolute w-3 h-3 pointer-events-none z-10"
        >
          <GlassMenuTrigger
            data-glass-ghost=""
            tabIndex={-1}
            aria-label="گزینه‌های پیام"
            className="!w-3 !h-3 !min-h-0 !px-0 rounded-full opacity-0 pointer-events-none !border-0 !shadow-none !bg-white/80 dark:!bg-neutral-900/80"
          />
        </div>
      )}

      {/* Compact sender name header above attachments when message has no text bubble */}
      {isFirstInGroup && !hasTextBubble && (
        <div dir="rtl" className="flex items-center gap-1.5 text-xs px-1">
          <span className={`font-bold truncate ${isMe ? 'text-[#3b82f6] dark:text-[#60a5fa]' : sender.tone}`}>
            {sender.name}
          </span>
          <span aria-hidden="true" className="text-gray-300 dark:text-gray-600">
            ·
          </span>
          <span
            className={`text-[11px] font-medium whitespace-nowrap ${
              sender.role === 'معلم'
                ? 'text-[#2E6F5E] dark:text-[#86CBB8]'
                : 'text-gray-400 dark:text-gray-400'
            }`}
          >
            {sender.role}
          </span>
        </div>
      )}

      {/* ReUI c-message-5: Vertical Image Attachments stacked above the text bubble */}
      {imageAttachments.map((att, imgIdx) => {
        const isLastImage = imgIdx === imageAttachments.length - 1;
        const isImageOnlyLastBlock =
          !hasTextBubble && fileAttachments.length === 0 && isLastImage;
        const sizeLabel = formatPersianFileSize(att.size);
        const metaLine = [att.ext, sizeLabel].filter(Boolean).join(' · ');

        return (
          <Attachment
            key={att.id}
            orientation="vertical"
            tone={attachmentTone}
            cornerFlush={isLastInGroup && isImageOnlyLastBlock}
            className={`${
              isHighlighted ? 'ring-2 ring-amber-400/90 dark:ring-amber-400/70' : ''
            } ${
              isMenuOpen && isMe ? 'ring-2 ring-white/60 dark:ring-[#60a5fa]/70' : ''
            }`}
          >
            <AttachmentMedia variant="image">
              <img
                src={att.url}
                alt={att.name}
                loading="lazy"
                decoding="async"
                className="cursor-zoom-in"
                onClick={() => onPreviewImage(att)}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onPreviewImage(att);
                }}
                aria-label={`بزرگ‌نمایی ${att.name}`}
                title="مشاهده تصویر"
                className="absolute top-2 left-2 size-7 rounded-lg bg-black/45 hover:bg-black/65 text-white backdrop-blur-xs inline-flex items-center justify-center opacity-0 group-hover/attachment:opacity-100 focus-visible:opacity-100 transition cursor-pointer"
              >
                <Maximize2 className="size-3.5" />
              </button>
            </AttachmentMedia>
            <AttachmentContent>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <AttachmentTitle title={att.name}>{att.name}</AttachmentTitle>
                  <AttachmentDescription>{metaLine || 'تصویر پیوست'}</AttachmentDescription>
                </div>
                <AttachmentAction
                  variant="ghost"
                  aria-label={`دانلود ${att.name}`}
                  title="دانلود تصویر"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDownloadAttachment(att);
                  }}
                  className="size-7 rounded-lg"
                >
                  <Download aria-hidden="true" className="size-3.5" />
                </AttachmentAction>
              </div>
              {isImageOnlyLastBlock && renderMetaFooter('mt-1.5')}
            </AttachmentContent>
          </Attachment>
        );
      })}

      {/* Text Bubble */}
      {hasTextBubble && (
        <div
          dir="rtl"
          className={`relative min-w-[140px] max-w-full px-4 py-2.5 transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${bubbleRadius} ${
            isMe
              ? 'bg-[#3b82f6] text-white shadow-[0_2px_10px_rgba(59,130,246,0.22)] cursor-pointer'
              : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200/80 dark:border-gray-700/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
          } ${
            isHighlighted
              ? 'ring-2 ring-amber-400/90 dark:ring-amber-400/70'
              : ''
          } ${
            isMenuOpen && isMe ? 'ring-2 ring-white/60 dark:ring-[#60a5fa]/70' : ''
          }`}
        >
          {/* Sender name & role on the first message of each consecutive burst */}
          {isFirstInGroup && (
            <div className="flex items-center justify-between gap-4 mb-1">
              <div className="flex items-center gap-1.5 text-xs min-w-0">
                <span
                  className={`font-bold truncate ${
                    isMe ? 'text-white/95' : sender.tone
                  }`}
                >
                  {sender.name}
                </span>
                <span
                  aria-hidden="true"
                  className={isMe ? 'text-white/45' : 'text-gray-300 dark:text-gray-600'}
                >
                  ·
                </span>
                <span
                  className={`text-[11px] font-medium whitespace-nowrap ${
                    isMe
                      ? 'text-white/75'
                      : sender.role === 'معلم'
                        ? 'text-[#2E6F5E] dark:text-[#86CBB8]'
                        : 'text-gray-400 dark:text-gray-400'
                  }`}
                >
                  {sender.role}
                </span>
              </div>
            </div>
          )}

          {/* Quoted Reply Snippet (if replying to another message) */}
          {message.replyTo && (
            <div
              className={`mb-2 rounded-xl px-2.5 py-1.5 text-xs border ${
                isMe
                  ? 'bg-white/12 border-white/20 text-white/90'
                  : 'bg-gray-50 dark:bg-gray-900/50 border-gray-200/75 dark:border-gray-700/70 text-gray-600 dark:text-gray-300'
              }`}
            >
              <div className={`font-bold text-[11px] mb-0.5 ${isMe ? 'text-white' : 'text-[#3b82f6] dark:text-[#60a5fa]'}`}>
                پاسخ به {message.replyTo.senderName}
              </div>
              <p className="truncate opacity-85">{message.replyTo.text}</p>
            </div>
          )}

          {/* Message Text */}
          {message.text?.trim() && (
            <p
              className={`text-[13.5px] sm:text-sm leading-relaxed whitespace-pre-line break-words text-right ${
                isMe ? 'text-white' : 'text-gray-700 dark:text-gray-200'
              }`}
            >
              {message.text}
            </p>
          )}

          {/* Timestamp, Edited state, Delivery check */}
          {renderMetaFooter('mt-1.5')}
        </div>
      )}

      {/* ReUI c-message-5: Horizontal Document / File Attachments stacked cleanly below the bubble */}
      {fileAttachments.map((att, fileIdx) => {
        const FileIcon = getAttachmentIconComponent(att.mime, att.name);
        const isLastFile = fileIdx === fileAttachments.length - 1;
        const sizeLabel = formatPersianFileSize(att.size);
        const metaLine = [att.ext, sizeLabel].filter(Boolean).join(' · ');

        return (
          <Attachment
            key={att.id}
            orientation="horizontal"
            tone={attachmentTone}
            cornerFlush={isLastInGroup && isLastFile}
            className={`${
              isHighlighted ? 'ring-2 ring-amber-400/90 dark:ring-amber-400/70' : ''
            } ${
              isMenuOpen && isMe ? 'ring-2 ring-white/60 dark:ring-[#60a5fa]/70' : ''
            }`}
          >
            <AttachmentMedia variant="icon">
              <FileIcon aria-hidden="true" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle title={att.name}>{att.name}</AttachmentTitle>
              <div className="flex items-center gap-2">
                <AttachmentDescription className="flex-1">
                  {metaLine || 'فایل پیوست'}
                </AttachmentDescription>
                {!hasTextBubble && isLastFile && renderMetaFooter('mt-0.5 shrink-0')}
              </div>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                variant="secondary"
                aria-label={`دانلود ${att.name}`}
                title={`دانلود ${att.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onDownloadAttachment(att);
                }}
              >
                <Download aria-hidden="true" />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        );
      })}
    </div>
  );

  return (
    <div
      dir="ltr"
      style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}
      className={`t-qa-item group/msg flex items-end gap-2.5 ${
        isFirstInGroup ? 'mt-4 first:mt-0' : 'mt-1'
      }`}
    >
      {/* Left-aligned circular user avatar pinned to the bottom of the sender's last message */}
      <div className="w-9 shrink-0 flex items-end justify-center">
        {isLastInGroup ? (
          <UserAvatar sender={sender} />
        ) : (
          <span className="w-9 h-1 block" aria-hidden="true" />
        )}
      </div>

      {/* Bubble + Attachments + interactive controls */}
      <div className="relative flex items-center gap-1.5 max-w-[min(80%,540px)] min-w-0">
        {isMe ? (
          <GlassMenu open={isMenuOpen} onOpenChange={onMenuOpenChange}>
            {messageStack}
            <GlassMenuContent align="start" sideOffset={6} className="text-right">
              <div dir="rtl">
                <GlassMenuItem onSelect={() => onEdit(message)}>
                  <Pencil className="size-4" />
                  <span>{message.text?.trim() ? 'ویرایش پیام' : 'افزودن توضیح'}</span>
                </GlassMenuItem>
                <GlassMenuSeparator />
                <GlassMenuItem destructive onSelect={() => onDeleteRequest(message)}>
                  <Trash2 className="size-4" />
                  <span>حذف پیام</span>
                </GlassMenuItem>
              </div>
            </GlassMenuContent>
          </GlassMenu>
        ) : (
          <>
            {messageStack}
            <button
              type="button"
              onClick={() => onReply(message, sender)}
              aria-label={`پاسخ به ${sender.name}`}
              title="پاسخ به این پیام"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-gray-400 hover:text-[#3b82f6] dark:hover:text-[#60a5fa] hover:bg-white dark:hover:bg-gray-800 border border-transparent hover:border-gray-200/80 dark:hover:border-gray-700/70 opacity-0 group-hover/msg:opacity-100 focus-visible:opacity-100 transition cursor-pointer shrink-0"
            >
              <Reply className="size-3.5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function StudentClassGroup() {
  const [groups, setGroups] = useState(loadGroups);
  const [activeId, setActiveId] = useState(() => loadGroups()[0]?.id || 'g1');
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [sidebarFilter, setSidebarFilter] = useState('all'); // 'all' | 'unread' | 'notices'
  const [sidebarMenuOpen, setSidebarMenuOpen] = useState(false);

  // Mobile responsive view toggle
  const [mobileShowChat, setMobileShowChat] = useState(false);

  // Messages render immediately without skeleton flash
  const [isLoadingMessages] = useState(false);

  // In-chat search & info panel
  const [chatSearchOpen, setChatSearchOpen] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [infoDrawerOpen, setInfoDrawerOpen] = useState(false);

  // Composer, attachments, editing, replying & error shake state
  const [msgText, setMsgText] = useState('');
  const [pendingAttachments, setPendingAttachments] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [editingMessage, setEditingMessage] = useState(null);
  const [replyingTo, setReplyingTo] = useState(null);
  const [inputError, setInputError] = useState(false);
  const [inputShaking, setInputShaking] = useState(false);

  // Controlled Liquid Glass menu + Delete confirmation dialog
  const [openMenuId, setOpenMenuId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [expandedNoticeKind, setExpandedNoticeKind] = useState(null); // null | 'important' | 'assignments'
  const [selectedNoticeId, setSelectedNoticeId] = useState(null);

  const messagesEndRef = useRef(null);
  const composerInputRef = useRef(null);
  const composerWrapRef = useRef(null);
  const fileInputRef = useRef(null);
  const noticeTabsRef = useRef(null);
  const noticePillRef = useRef(null);
  const noticePillMountedRef = useRef(false);
  const dragDepthRef = useRef(0);
  const shakeTimerRef = useRef(null);
  const loadTimerRef = useRef(null);

  // transitions.dev: Tabs sliding orchestration for notice/assignment modal tabs
  useEffect(() => {
    if (!expandedNoticeKind) {
      noticePillMountedRef.current = false;
      return;
    }
    const bar = noticeTabsRef.current;
    const pill = noticePillRef.current;
    if (!bar || !pill) return;

    const moveTo = (animate) => {
      const active = bar.querySelector('[aria-selected="true"]') || bar.querySelector('.t-tab');
      if (!active) return;
      if (!animate) {
        const prev = pill.style.transition;
        pill.style.transition = 'none';
        pill.style.transform = `translateX(${active.offsetLeft}px)`;
        pill.style.width = `${active.offsetWidth}px`;
        void pill.offsetWidth;
        pill.style.transition = prev;
      } else {
        pill.style.transform = `translateX(${active.offsetLeft}px)`;
        pill.style.width = `${active.offsetWidth}px`;
      }
    };

    const raf = window.requestAnimationFrame(() => {
      moveTo(noticePillMountedRef.current);
      noticePillMountedRef.current = true;
    });
    const onResize = () => moveTo(false);
    window.addEventListener('resize', onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [expandedNoticeKind]);

  // Persist groups in localStorage safely (falling back cleanly if large media exceeds quota)
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
    } catch {
      try {
        const compact = groups.map((g) => ({
          ...g,
          messages: (g.messages || []).map((m) =>
            m.attachments?.length
              ? {
                  ...m,
                  attachments: m.attachments.map((att) =>
                    typeof att.url === 'string' && att.url.startsWith('data:') && att.url.length > 260000
                      ? { ...att, url: '' }
                      : att
                  ),
                }
              : m
          ),
        }));
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
      } catch {}
    }
  }, [groups]);

  // Close image lightbox on Escape
  useEffect(() => {
    if (!previewImage) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewImage]);

  useEffect(() => {
    setOpenMenuId(null);
  }, [activeId]);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const activeGroup = useMemo(
    () => groups.find((g) => g.id === activeId) || groups[0],
    [groups, activeId]
  );

  // Auto-scroll to bottom when messages finish loading or a new message arrives
  useEffect(() => {
    if (!isLoadingMessages && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [isLoadingMessages, activeGroup?.messages?.length]);

  const filteredGroups = useMemo(() => {
    const q = sidebarSearch.trim().toLowerCase();
    return groups.filter((g) => {
      if (sidebarFilter === 'unread' && !(g.unreadCount > 0)) return false;
      if (sidebarFilter === 'notices' && !(g.notices?.length > 0)) return false;
      if (!q) return true;
      const lastMsg = g.messages[g.messages.length - 1];
      const hay = `${g.name} ${g.teacher} ${g.code} ${getMessagePreviewText(lastMsg)}`.toLowerCase();
      return hay.includes(q);
    });
  }, [groups, sidebarSearch, sidebarFilter]);

  const visibleMessages = useMemo(() => {
    if (!activeGroup) return [];
    const q = chatSearchQuery.trim().toLowerCase();
    if (!q) return activeGroup.messages;
    return activeGroup.messages.filter((m) => {
      const sender = getSenderInfo(m.senderId);
      const attachmentNames = (m.attachments || []).map((a) => a.name).join(' ');
      return (
        (m.text || '').toLowerCase().includes(q) ||
        sender.name.toLowerCase().includes(q) ||
        attachmentNames.toLowerCase().includes(q)
      );
    });
  }, [activeGroup, chatSearchQuery]);

  const handleSelectGroup = (groupId) => {
    setActiveId(groupId);
    setMobileShowChat(true);
    setEditingMessage(null);
    setReplyingTo(null);
    setPendingAttachments([]);
    setMsgText('');
    setInputError(false);
    setChatSearchOpen(false);
    setChatSearchQuery('');
    // Clear unread count for selected group
    setGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, unreadCount: 0 } : g))
    );
  };

  const triggerInputShake = () => {
    setInputError(true);
    setInputShaking(false);
    window.requestAnimationFrame(() => {
      if (composerWrapRef.current) void composerWrapRef.current.offsetWidth;
      setInputShaking(true);
    });
    if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = window.setTimeout(() => {
      setInputShaking(false);
    }, 300);
  };

  const queueIncomingFiles = async (fileList) => {
    const files = Array.from(fileList || []).slice(0, 6);
    if (files.length === 0) return;
    if (editingMessage) setEditingMessage(null);
    const prepared = await Promise.all(files.map(readFileAsAttachment));
    setPendingAttachments((prev) => [...prev, ...prepared].slice(0, 8));
    setInputError(false);
    window.requestAnimationFrame(() => {
      composerInputRef.current?.focus();
    });
  };

  const handleFileInputChange = (e) => {
    queueIncomingFiles(e.target.files);
    e.target.value = '';
  };

  const handleRemovePendingAttachment = (attId) => {
    setPendingAttachments((prev) => prev.filter((item) => item.id !== attId));
  };

  const handleComposerPaste = (e) => {
    const items = Array.from(e.clipboardData?.items || []);
    const pastedFiles = items
      .filter((item) => item.kind === 'file')
      .map((item) => item.getAsFile())
      .filter(Boolean);
    if (pastedFiles.length > 0) {
      e.preventDefault();
      queueIncomingFiles(pastedFiles);
    }
  };

  const handleChatDragEnter = (e) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    dragDepthRef.current += 1;
    setIsDraggingFiles(true);
  };

  const handleChatDragOver = (e) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
  };

  const handleChatDragLeave = (e) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) setIsDraggingFiles(false);
  };

  const handleChatDrop = (e) => {
    if (!e.dataTransfer?.files?.length) return;
    e.preventDefault();
    dragDepthRef.current = 0;
    setIsDraggingFiles(false);
    queueIncomingFiles(e.dataTransfer.files);
  };

  const handleStartEdit = (message) => {
    setOpenMenuId(null);
    setReplyingTo(null);
    setPendingAttachments([]);
    setEditingMessage(message);
    setMsgText(message.text || '');
    setInputError(false);
    window.requestAnimationFrame(() => {
      composerInputRef.current?.focus();
    });
  };

  const handleCancelEdit = () => {
    setEditingMessage(null);
    setMsgText('');
    setInputError(false);
  };

  const handleStartReply = (message, sender) => {
    setEditingMessage(null);
    setReplyingTo({
      id: message.id,
      senderName: sender.name,
      text: getMessagePreviewText(message),
    });
    window.requestAnimationFrame(() => {
      composerInputRef.current?.focus();
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget || !activeGroup) return;
    setGroups((prev) =>
      prev.map((g) =>
        g.id === activeGroup.id
          ? { ...g, messages: g.messages.filter((m) => m.id !== deleteTarget.id) }
          : g
      )
    );
    if (editingMessage?.id === deleteTarget.id) {
      setEditingMessage(null);
      setMsgText('');
    }
    setDeleteTarget(null);
  };

  const handleSubmitMessage = (e) => {
    e?.preventDefault();
    const cleaned = msgText.trim();

    if (editingMessage) {
      const hasExistingAttachments = Boolean(editingMessage.attachments?.length);
      if (!cleaned && !hasExistingAttachments) {
        triggerInputShake();
        return;
      }
      setGroups((prev) =>
        prev.map((g) =>
          g.id === activeGroup.id
            ? {
                ...g,
                messages: g.messages.map((m) =>
                  m.id === editingMessage.id
                    ? { ...m, text: cleaned, edited: true }
                    : m
                ),
              }
            : g
        )
      );
      setEditingMessage(null);
      setMsgText('');
      setInputError(false);
      return;
    }

    if (!cleaned && pendingAttachments.length === 0) {
      triggerInputShake();
      return;
    }

    const newMsg = {
      id: `m-${Date.now()}`,
      senderId: 'me',
      isMe: true,
      time: getCurrentPersianTime(),
      text: cleaned,
      ...(pendingAttachments.length > 0 ? { attachments: pendingAttachments } : {}),
      ...(replyingTo ? { replyTo: replyingTo } : {}),
    };

    setGroups((prev) =>
      prev.map((g) =>
        g.id === activeGroup.id
          ? { ...g, unreadCount: 0, messages: [...g.messages, newMsg] }
          : g
      )
    );
    setMsgText('');
    setPendingAttachments([]);
    setReplyingTo(null);
    setInputError(false);
  };

  const handleComposerKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (editingMessage) handleCancelEdit();
      else if (replyingTo) setReplyingTo(null);
      else if (pendingAttachments.length > 0) setPendingAttachments([]);
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-100 dark:bg-gray-900">
      <main className="grow w-full max-w-9xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col">
        {/* Telegram-Style Two-Column Workspace Frame (Left: Groups List, Right: Main Class Chat) */}
        <div
          dir="ltr"
          className="flex-1 flex h-[calc(100vh-7.5rem)] min-h-[560px] max-h-[860px] rounded-3xl bg-[#E8EBEF]/80 dark:bg-[#17181B] border border-gray-200/90 dark:border-gray-800 shadow-[0_10px_34px_-12px_rgba(28,29,31,0.12)] dark:shadow-[0_16px_42px_-12px_rgba(0,0,0,0.45)] p-2 sm:p-2.5 gap-2.5 overflow-hidden"
        >
          {/* LEFT SIDEBAR: Class Groups List */}
          <aside
            aria-label="فهرست گروه‌های کلاسی"
            className={`${
              mobileShowChat ? 'hidden md:flex' : 'flex'
            } w-full md:w-[300px] lg:w-[330px] shrink-0 flex-col bg-transparent`}
          >
            {/* Sidebar Top Bar: Menu Filter + Search Bar */}
            <div className="flex items-center gap-2 px-1.5 pt-1 pb-3">
              <div dir="ltr" className="shrink-0">
                <GlassMenu open={sidebarMenuOpen} onOpenChange={setSidebarMenuOpen}>
                  <GlassMenuTrigger
                    aria-label="فیلتر گروه‌های کلاسی"
                    className="!w-10 !h-10 !min-h-0 !px-0 rounded-full !bg-white/85 dark:!bg-gray-800/90 !text-gray-700 dark:!text-gray-200 border border-gray-200/80 dark:border-gray-700/70"
                  >
                    <Menu01 className="size-[18px]" />
                  </GlassMenuTrigger>
                  <GlassMenuContent align="start" sideOffset={8} className="text-right">
                    <div dir="rtl">
                      <GlassMenuItem onSelect={() => setSidebarFilter('all')}>
                        <BookOpen01 className="size-4" />
                        <span>همه گروه‌های کلاسی</span>
                        {sidebarFilter === 'all' && <Check className="size-3.5 mr-auto text-[#3b82f6] dark:text-[#60a5fa]" />}
                      </GlassMenuItem>
                      <GlassMenuItem onSelect={() => setSidebarFilter('unread')}>
                        <Bell01 className="size-4" />
                        <span>دارای پیام جدید</span>
                        {sidebarFilter === 'unread' && <Check className="size-3.5 mr-auto text-[#3b82f6] dark:text-[#60a5fa]" />}
                      </GlassMenuItem>
                      <GlassMenuItem onSelect={() => setSidebarFilter('notices')}>
                        <CalendarDays className="size-4" />
                        <span>دارای اطلاعیه و تکلیف</span>
                        {sidebarFilter === 'notices' && <Check className="size-3.5 mr-auto text-[#3b82f6] dark:text-[#60a5fa]" />}
                      </GlassMenuItem>
                    </div>
                  </GlassMenuContent>
                </GlassMenu>
              </div>

              <div dir="rtl" className="relative flex-1">
                <SearchLg className="size-4 text-gray-400 dark:text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={sidebarSearch}
                  onChange={(e) => setSidebarSearch(e.target.value)}
                  placeholder="جست‌وجوی کلاس یا پیام..."
                  aria-label="جست‌وجوی گروه کلاسی"
                  className="w-full h-10 rounded-full bg-white/90 dark:bg-gray-800/90 border border-gray-200/80 dark:border-gray-700/70 pr-10 pl-8 text-xs sm:text-[13px] text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6]/30 transition"
                />
                {sidebarSearch && (
                  <button
                    type="button"
                    onClick={() => setSidebarSearch('')}
                    aria-label="پاک کردن جست‌وجو"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Active Filter Indicator */}
            {sidebarFilter !== 'all' && (
              <div dir="rtl" className="px-2 pb-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>
                  فیلتر:{' '}
                  <strong className="text-gray-800 dark:text-gray-200">
                    {sidebarFilter === 'unread' ? 'پیام‌های جدید' : 'دارای اطلاعیه'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarFilter('all')}
                  className="text-[#3b82f6] dark:text-[#60a5fa] hover:underline cursor-pointer"
                >
                  نمایش همه
                </button>
              </div>
            )}

            {/* Groups Scrollable List (left-aligned to match wireframe) */}
            <div dir="ltr" className="flex-1 overflow-y-auto px-1 space-y-1 text-left">
              {filteredGroups.length === 0 ? (
                <div className="py-12 px-4 text-left">
                  <p dir="rtl" className="text-left text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    هیچ گروه کلاسی با این جست‌وجو پیدا نشد.
                  </p>
                </div>
              ) : (
                filteredGroups.map((group) => {
                  const isActive = group.id === activeGroup?.id;
                  const lastMsg = group.messages[group.messages.length - 1];
                  const lastSender = lastMsg ? getSenderInfo(lastMsg.senderId) : null;

                  return (
                    <button
                      key={group.id}
                      type="button"
                      dir="ltr"
                      onClick={() => handleSelectGroup(group.id)}
                      className={`w-full text-left rounded-2xl px-3 py-2.5 flex items-center gap-3 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white dark:bg-gray-800 shadow-[0_2px_10px_rgba(28,29,31,0.07)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)] ring-1 ring-[#3b82f6]/25 dark:ring-[#60a5fa]/30'
                          : 'hover:bg-white/65 dark:hover:bg-gray-800/55'
                      }`}
                    >
                      {/* Group Profile Circle on the Left */}
                      <div className="relative shrink-0">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold tracking-tight shadow-xs ${group.avatarBg}`}
                        >
                          {group.shortCode}
                        </div>
                      </div>

                      {/* Group Title + Last Message Preview (left-aligned) */}
                      <div className="min-w-0 flex-1 text-left">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <span
                            dir="rtl"
                            className={`text-[13.5px] font-bold truncate text-left ${
                              isActive
                                ? 'text-[#3b82f6] dark:text-[#93c5fd]'
                                : 'text-gray-800 dark:text-gray-100'
                            }`}
                          >
                            {group.name}
                          </span>
                          {lastMsg && (
                            <span className="text-[10.5px] text-gray-400 dark:text-gray-500 whitespace-nowrap shrink-0 tabular-nums">
                              {lastMsg.time}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <p dir="rtl" className="text-left text-xs text-gray-500 dark:text-gray-400 truncate flex-1">
                            {lastMsg ? (
                              <>
                                <span
                                  className={
                                    lastMsg.senderId === 'me'
                                      ? 'text-[#3b82f6] dark:text-[#60a5fa] font-semibold'
                                      : 'text-gray-600 dark:text-gray-300 font-semibold'
                                  }
                                >
                                  {lastMsg.senderId === 'me' ? 'شما' : lastSender?.name}:
                                </span>{' '}
                                {getMessagePreviewText(lastMsg)}
                              </>
                            ) : (
                              'هنوز پیامی ثبت نشده است'
                            )}
                          </p>

                          {group.unreadCount > 0 && !isActive && (
                            <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#3b82f6] text-white text-[10.5px] font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                              {group.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* RIGHT PANEL: Main Class Chat Surface */}
          <section
            aria-label={activeGroup ? `گفت‌وگوی ${activeGroup.name}` : 'گفت‌وگوی گروهی'}
            onDragEnter={handleChatDragEnter}
            onDragOver={handleChatDragOver}
            onDragLeave={handleChatDragLeave}
            onDrop={handleChatDrop}
            className={`${
              mobileShowChat ? 'flex' : 'hidden md:flex'
            } flex-1 min-w-0 flex-col rounded-[22px] bg-[#F1F3F6] dark:bg-[#1C1D1F] border border-gray-300/70 dark:border-gray-700/75 overflow-hidden relative`}
          >
            {/* Subtle Drag-and-Drop Overlay for Uploading Files/Images */}
            <AnimatePresence>
              {isDraggingFiles && (
                <motion.div
                  dir="rtl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="absolute inset-0 z-30 bg-[#3b82f6]/12 dark:bg-[#3b82f6]/22 backdrop-blur-xs border-2 border-dashed border-[#3b82f6] dark:border-[#60a5fa] rounded-[22px] flex flex-col items-center justify-center gap-2 pointer-events-none"
                >
                  <div className="size-12 rounded-2xl bg-white dark:bg-gray-800 text-[#3b82f6] dark:text-[#93c5fd] shadow-md flex items-center justify-center">
                    <Paperclip className="size-5" />
                  </div>
                  <p className="text-sm font-bold text-[#3b82f6] dark:text-[#dbeafe]">
                    تصویر یا فایل را اینجا رها کنید
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    تصاویر، PDF، فایل‌های اکسل و جزوه پشتیبانی می‌شوند
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
            {/* Chat Header Bar */}
            <header
              dir="rtl"
              className="shrink-0 bg-white/95 dark:bg-[#23252A] border-b border-gray-200/80 dark:border-gray-700/70 px-4 sm:px-5 py-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Mobile Back Button */}
                <button
                  type="button"
                  onClick={() => setMobileShowChat(false)}
                  aria-label="بازگشت به فهرست گروه‌ها"
                  className="md:hidden w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700/60 inline-flex items-center justify-center text-gray-600 dark:text-gray-300 shrink-0 cursor-pointer"
                >
                  <ArrowRight className="size-4" />
                </button>

                {/* Active Group Avatar */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-xs ${activeGroup.avatarBg}`}
                >
                  {activeGroup.shortCode}
                </div>

                <div className="min-w-0">
                  <h1 className="text-sm sm:text-[15px] font-bold text-gray-900 dark:text-gray-100 truncate">
                    {activeGroup.name}
                  </h1>
                  <div className="flex items-center gap-1.5 text-[11.5px] text-gray-500 dark:text-gray-400 truncate">
                    <span>{activeGroup.teacher}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeGroup.membersCount} عضو</span>
                    <span aria-hidden="true" className="hidden sm:inline">·</span>
                    <span className="hidden sm:inline tabular-nums">کد {activeGroup.code}</span>
                  </div>
                </div>
              </div>

              {/* Header Functional Controls */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setChatSearchOpen((prev) => !prev);
                    if (chatSearchOpen) setChatSearchQuery('');
                  }}
                  aria-label="جست‌وجو در پیام‌های این گروه"
                  title="جست‌وجو در پیام‌ها"
                  className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition cursor-pointer ${
                    chatSearchOpen
                      ? 'bg-[#3b82f6]/12 text-[#3b82f6] dark:bg-[#3b82f6]/30 dark:text-[#93c5fd]'
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/60 hover:text-gray-800 dark:hover:text-gray-100'
                  }`}
                >
                  <SearchLg className="size-[18px]" />
                </button>

                <button
                  type="button"
                  onClick={() => setInfoDrawerOpen((prev) => !prev)}
                  aria-label="اطلاعیه‌ها و اعضای گروه"
                  title="اطلاعیه‌ها و اعضا"
                  className={`relative h-9 px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    infoDrawerOpen
                      ? 'bg-[#3b82f6] text-white'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/60'
                  }`}
                >
                  <Users01 className="size-4 shrink-0" />
                  <span className="hidden sm:inline">اطلاعیه‌ها و اعضا</span>
                  {activeGroup.notices?.length > 0 && !infoDrawerOpen && (
                    <span className="text-[11px] text-[#3b82f6] dark:text-[#60a5fa] tabular-nums">
                      ({activeGroup.notices.length})
                    </span>
                  )}
                </button>
              </div>
            </header>

            {/* Collapsible In-Chat Search Strip */}
            <AnimatePresence>
              {chatSearchOpen && (
                <motion.div
                  dir="rtl"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="shrink-0 px-4 py-2.5 bg-white/90 dark:bg-[#23252A]/95 border-b border-gray-200/75 dark:border-gray-700/70 flex items-center gap-2.5"
                >
                  <SearchLg className="size-4 text-gray-400 shrink-0" />
                  <input
                    type="text"
                    value={chatSearchQuery}
                    onChange={(e) => setChatSearchQuery(e.target.value)}
                    placeholder="جست‌وجو در متن پیام‌ها یا نام فرستنده..."
                    autoFocus
                    className="flex-1 bg-transparent border-0 p-0 text-xs sm:text-sm text-gray-800 dark:text-gray-100 placeholder:text-gray-400 focus:ring-0"
                  />
                  {chatSearchQuery && (
                    <span className="text-xs text-gray-400 tabular-nums whitespace-nowrap">
                      {visibleMessages.length} نتیجه
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setChatSearchOpen(false);
                      setChatSearchQuery('');
                    }}
                    aria-label="بستن جست‌وجو"
                    className="w-7 h-7 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700/70 inline-flex items-center justify-center text-gray-500 cursor-pointer"
                  >
                    <X className="size-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Body: Messages Stream + Optional Notices/Members Side Drawer */}
            <div className="flex-1 min-h-0 flex relative overflow-hidden">
              {/* Main Scrollable Chat Stream */}
              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
                  {isLoadingMessages ? (
                    /* @reui/c-skeleton-3 animated skeleton loader while messages load */
                    <ChatMessageSkeleton />
                  ) : visibleMessages.length === 0 ? (
                    <div
                      dir="rtl"
                      className="h-full flex flex-col items-center justify-center text-center py-12 px-4"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#3b82f6]/10 dark:bg-[#3b82f6]/25 text-[#3b82f6] dark:text-[#60a5fa] flex items-center justify-center mb-3">
                        <Sparkles className="size-5" />
                      </div>
                      <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                        {chatSearchQuery ? 'پیامی با این عبارت پیدا نشد' : 'هنوز پیامی در این گروه ارسال نشده'}
                      </h2>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-xs leading-relaxed">
                        {chatSearchQuery
                          ? 'عبارت دیگری امتحان کنید یا جست‌وجو را پاک کنید.'
                          : 'اولین سؤال یا پیام خود را برای معلم و هم‌کلاسی‌ها بفرستید.'}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col">
                      {/* Helpful quiet hint about holding own messages */}
                      <div dir="rtl" className="mb-4 flex justify-center">
                        <span className="text-[11px] text-gray-400 dark:text-gray-500">
                          امروز · برای ویرایش یا حذف پیام‌های خودتان، روی پیام نگه دارید
                        </span>
                      </div>

                      {visibleMessages.map((msg, idx) => {
                        const prevMsg = visibleMessages[idx - 1];
                        const nextMsg = visibleMessages[idx + 1];
                        const isFirstInGroup = !prevMsg || prevMsg.senderId !== msg.senderId;
                        const isLastInGroup = !nextMsg || nextMsg.senderId !== msg.senderId;
                        const sender = getSenderInfo(msg.senderId);

                        return (
                          <ChatMessageRow
                            key={msg.id}
                            index={idx}
                            message={msg}
                            sender={sender}
                            isFirstInGroup={isFirstInGroup}
                            isLastInGroup={isLastInGroup}
                            isMenuOpen={openMenuId === msg.id}
                            onMenuOpenChange={(open) => setOpenMenuId(open ? msg.id : null)}
                            onEdit={handleStartEdit}
                            onDeleteRequest={(target) => {
                              setOpenMenuId(null);
                              setDeleteTarget(target);
                            }}
                            onReply={handleStartReply}
                            onPreviewImage={setPreviewImage}
                            onDownloadAttachment={downloadAttachment}
                            highlightQuery={chatSearchQuery}
                          />
                        );
                      })}
                      <div ref={messagesEndRef} className="h-2" />
                    </div>
                  )}
                </div>

                {/* Bottom Composer Area (Edit / Reply Banner + Pending Attachments + Input) */}
                <div
                  dir="rtl"
                  className="shrink-0 bg-white/95 dark:bg-[#23252A] border-t border-gray-200/80 dark:border-gray-700/70 px-3.5 sm:px-5 py-3"
                >
                  {/* Animated Edit or Reply Banner */}
                  <AnimatePresence>
                    {(editingMessage || replyingTo) && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="mb-2.5 flex items-center justify-between gap-3 rounded-2xl bg-[#3b82f6]/[0.07] dark:bg-[#3b82f6]/20 border border-[#3b82f6]/20 dark:border-[#6A86DF]/30 px-3.5 py-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-7 h-7 rounded-full bg-[#3b82f6]/15 dark:bg-[#3b82f6]/35 text-[#3b82f6] dark:text-[#93c5fd] inline-flex items-center justify-center shrink-0">
                            {editingMessage ? <Pencil className="size-3.5" /> : <Reply className="size-3.5" />}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[11.5px] font-bold text-[#3b82f6] dark:text-[#93c5fd]">
                              {editingMessage
                                ? 'در حال ویرایش پیام'
                                : `پاسخ به ${replyingTo.senderName}`}
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-300 truncate">
                              {editingMessage
                                ? getMessagePreviewText(editingMessage)
                                : replyingTo.text}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={editingMessage ? handleCancelEdit : () => setReplyingTo(null)}
                          aria-label="انصراف"
                          className="w-7 h-7 rounded-full hover:bg-black/5 dark:hover:bg-white/10 inline-flex items-center justify-center text-gray-500 dark:text-gray-300 shrink-0 cursor-pointer"
                        >
                          <X className="size-3.5" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Pending Attachments Preview Strip (ReUI style chips before sending) */}
                  <AnimatePresence>
                    {pendingAttachments.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="mb-2.5 flex items-center gap-2 overflow-x-auto pb-1"
                      >
                        {pendingAttachments.map((att) => {
                          const FileIcon = getAttachmentIconComponent(att.mime, att.name);
                          const sizeLabel = formatPersianFileSize(att.size);
                          return (
                            <div
                              key={att.id}
                              className="flex items-center gap-2.5 rounded-2xl bg-gray-50 dark:bg-gray-900/70 border border-gray-200/80 dark:border-gray-700/70 pl-2 pr-2.5 py-1.5 max-w-[230px] shrink-0"
                            >
                              {att.kind === 'image' && att.url ? (
                                <img
                                  src={att.url}
                                  alt={att.name}
                                  className="size-9 rounded-xl object-cover shrink-0 border border-gray-200/70 dark:border-gray-700/70"
                                />
                              ) : (
                                <div className="size-9 rounded-xl bg-[#3b82f6]/[0.08] dark:bg-[#3b82f6]/25 text-[#3b82f6] dark:text-[#93c5fd] flex items-center justify-center shrink-0">
                                  <FileIcon className="size-4" aria-hidden="true" />
                                </div>
                              )}

                              <div className="min-w-0 flex-1 text-right">
                                <div className="text-xs font-bold text-gray-800 dark:text-gray-100 truncate">
                                  {att.name}
                                </div>
                                <div className="text-[10.5px] text-gray-500 dark:text-gray-400 tabular-nums truncate">
                                  {[att.ext, sizeLabel].filter(Boolean).join(' · ')}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleRemovePendingAttachment(att.id)}
                                aria-label={`حذف ${att.name}`}
                                className="size-6 rounded-full hover:bg-gray-200/80 dark:hover:bg-gray-700 inline-flex items-center justify-center text-gray-500 dark:text-gray-300 shrink-0 cursor-pointer"
                              >
                                <X className="size-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Hidden Multi-File Input */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.zip,.txt"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />

                  {/* Input Form */}
                  <form onSubmit={handleSubmitMessage} noValidate className="flex items-end gap-2">
                    <button
                      type="button"
                      disabled={Boolean(editingMessage)}
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="پیوست تصویر یا فایل"
                      title="ارسال تصویر یا فایل"
                      className="size-11 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#18191C] hover:border-[#3b82f6]/50 hover:text-[#3b82f6] dark:hover:text-[#93c5fd] text-gray-500 dark:text-gray-400 inline-flex items-center justify-center transition cursor-pointer shrink-0 disabled:opacity-45 disabled:pointer-events-none"
                    >
                      <Paperclip className="size-[18px]" />
                    </button>

                    <div
                      ref={composerWrapRef}
                      className={`t-input flex-1 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#18191C] focus-within:border-[#3b82f6] dark:focus-within:border-[#6A86DF] focus-within:bg-white dark:focus-within:bg-[#1C1D21] transition ${
                        inputError ? 'is-error' : ''
                      } ${inputShaking ? 'is-shaking' : ''}`}
                    >
                      <textarea
                        ref={composerInputRef}
                        rows={1}
                        dir="rtl"
                        value={msgText}
                        onChange={(e) => {
                          setMsgText(e.target.value);
                          if (inputError) setInputError(false);
                        }}
                        onKeyDown={handleComposerKeyDown}
                        onPaste={handleComposerPaste}
                        placeholder={
                          editingMessage
                            ? 'متن جدید پیام را بنویسید...'
                            : pendingAttachments.length > 0
                              ? 'توضیحی برای پیوست بنویسید (اختیاری)...'
                              : `پیامی در ${activeGroup.name} بنویسید...`
                        }
                        aria-invalid={inputError}
                        className="w-full max-h-28 min-h-[44px] resize-none rounded-2xl border-0 bg-transparent px-4 py-2.5 text-sm text-right text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-0 leading-relaxed"
                      />
                    </div>

                    <button
                      type="submit"
                      aria-label={editingMessage ? 'ذخیره ویرایش پیام' : 'ارسال پیام'}
                      className="h-11 px-4 sm:px-5 rounded-2xl bg-[#3b82f6] hover:bg-[#2563eb] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm shadow-[#3b82f6]/25 transition cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      {editingMessage ? (
                        <>
                          <Check className="size-4" />
                          <span>ذخیره</span>
                        </>
                      ) : (
                        <>
                          <span>ارسال</span>
                          <SendHorizontal className="size-4 rtl:rotate-180" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>

              {/* Collapsible Notices & Class Members Panel */}
              <AnimatePresence>
                {infoDrawerOpen && (
                  <motion.aside
                    dir="rtl"
                    initial={{ x: '-100%', opacity: 0.7 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '-100%', opacity: 0.7 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                    className="w-[270px] sm:w-[290px] shrink-0 bg-white dark:bg-[#23252A] border-r border-gray-200/80 dark:border-gray-700/70 p-4 overflow-y-auto absolute inset-y-0 left-0 lg:static z-20 shadow-xl lg:shadow-none"
                  >
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-200/70 dark:border-gray-700/60">
                      <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                        اطلاعیه‌ها و اعضای کلاس
                      </h2>
                      <button
                        type="button"
                        onClick={() => setInfoDrawerOpen(false)}
                        aria-label="بستن پنل اطلاعات"
                        className="w-7 h-7 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700/60 inline-flex items-center justify-center text-gray-500 cursor-pointer"
                      >
                        <X className="size-4" />
                      </button>
                    </div>

                    {/* Notices Section */}
                    <div className="mb-6">
                      <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2.5">
                        اطلاعیه‌ها و تکالیف
                      </h3>
                      {activeGroup.notices?.length > 0 ? (
                        <div className="space-y-2.5">
                          {activeGroup.notices.map((n) => (
                            <button
                              key={n.id}
                              type="button"
                              onClick={() => {
                                setSelectedNoticeId(n.id);
                                setExpandedNoticeKind(
                                  n.status === 'تکلیف' ? 'assignments' : 'important'
                                );
                              }}
                              className="w-full text-right p-3 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/60 hover:border-[#3b82f6]/50 hover:bg-blue-50/45 dark:hover:bg-blue-950/30 transition cursor-pointer group"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="text-xs font-bold text-gray-800 dark:text-gray-100 leading-snug">
                                  {n.title}
                                </div>
                                <Maximize2 className="size-3.5 shrink-0 text-gray-400 group-hover:text-[#3b82f6] transition mt-0.5" />
                              </div>
                              <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400">
                                <span
                                  className={
                                    n.status === 'مهم'
                                      ? 'text-rose-600 dark:text-rose-400 font-semibold'
                                      : 'text-[#3b82f6] dark:text-[#60a5fa] font-semibold'
                                  }
                                >
                                  {n.status}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>موعد: {n.date}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                          اطلاعیه یا تکلیف جدیدی برای این کلاس ثبت نشده است.
                        </p>
                      )}
                    </div>

                    {/* Members Section */}
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2.5">
                        اعضای فعال ({activeGroup.membersCount})
                      </h3>
                      <div className="space-y-2">
                        {(activeGroup.members || []).map((memberId) => {
                          const member = getSenderInfo(memberId);
                          return (
                            <div
                              key={memberId}
                              className="flex items-center gap-2.5 py-1.5 px-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/70 transition"
                            >
                              <UserAvatar sender={member} size="sm" />
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-bold text-gray-800 dark:text-gray-100 truncate">
                                  {member.name}
                                </div>
                                <div className="text-[11px] text-gray-400 dark:text-gray-400 flex items-center gap-1">
                                  <span>{member.role}</span>
                                  {member.role === 'معلم' && (
                                    <CheckCircle className="size-3 text-[#2E6F5E] dark:text-[#86CBB8]" />
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.aside>
                )}
              </AnimatePresence>
            </div>
          </section>
        </div>
      </main>

      {/* Image Attachment Fullscreen Lightbox */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            dir="rtl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl overflow-hidden bg-white dark:bg-[#23252A] border border-white/15 shadow-2xl"
            >
              <div className="bg-black/90 flex items-center justify-center max-h-[70vh] overflow-hidden">
                <img
                  src={previewImage.url}
                  alt={previewImage.name}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0 text-right">
                  <div className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate">
                    {previewImage.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    {[previewImage.ext, formatPersianFileSize(previewImage.size)]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => downloadAttachment(previewImage)}
                    className="h-9 px-3.5 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Download className="size-3.5" />
                    <span>دانلود</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewImage(null)}
                    aria-label="بستن پیش‌نمایش تصویر"
                    className="size-9 rounded-xl bg-gray-100 dark:bg-gray-700/70 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-200 inline-flex items-center justify-center transition cursor-pointer"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Liquid Glass Modal for Active Class Important Notices & Assignments */}
      <AnimatePresence>
        {expandedNoticeKind && (() => {
          const activeNotices = activeGroup.notices || [];
          const importantItems = activeNotices.filter((n) => n.status !== 'تکلیف');
          const assignmentItems = activeNotices.filter((n) => n.status === 'تکلیف');
          const hasBothTabs = importantItems.length > 0 && assignmentItems.length > 0;
          const isAssignments = expandedNoticeKind === 'assignments';
          const items = isAssignments ? assignmentItems : importantItems;

          return (
            <motion.div
              dir="rtl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setExpandedNoticeKind(null)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setExpandedNoticeKind(null);
              }}
              tabIndex={-1}
              className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.86, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 12 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl"
              >
                <GlassCard
                  material="clear"
                  tint={0.9}
                  blur={14}
                  optics={{
                    tintColor: '#ffffff',
                    borderColor: '#e5e7eb',
                    borderAlpha: 0.85,
                    borderWidth: 1,
                    refraction: 1.05,
                    saturation: 1.35,
                  }}
                  className="w-full max-h-[82vh] flex flex-col overflow-hidden rounded-[28px] p-5 sm:p-6 text-gray-900 shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-gray-200/80">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-xl ${
                            isAssignments
                              ? 'bg-[#3b82f6]/12 text-[#3b82f6]'
                              : 'bg-rose-500/12 text-rose-600'
                          }`}
                        >
                          <Bell01 className="size-4" />
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-gray-900">
                          {isAssignments ? 'تکالیف این کلاس' : 'اطلاعیه‌های مهم این کلاس'}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {activeGroup.title} ·{' '}
                        {items.length > 0
                          ? isAssignments
                            ? `${items.length} تکلیف ثبت‌شده`
                            : `${items.length} اطلاعیه مهم`
                          : isAssignments
                          ? 'تاکنون تکلیفی ثبت نشده است'
                          : 'اطلاعیه مهمی ثبت نشده است'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedNoticeKind(null)}
                      aria-label="بستن پنجره"
                      className="size-9 rounded-full bg-gray-100/90 hover:bg-gray-200 text-gray-600 inline-flex items-center justify-center transition cursor-pointer shrink-0"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  {hasBothTabs && (
                    <div className="pt-3 pb-3">
                      <div ref={noticeTabsRef} className="t-tabs" role="tablist" aria-label="بخش‌های اطلاعیه کلاس">
                        <span ref={noticePillRef} className="t-tabs-pill" aria-hidden="true" />
                        <button
                          type="button"
                          role="tab"
                          aria-selected={!isAssignments}
                          onClick={() => setExpandedNoticeKind('important')}
                          className="t-tab"
                        >
                          اطلاعیه‌های مهم
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isAssignments}
                          onClick={() => setExpandedNoticeKind('assignments')}
                          className="t-tab"
                        >
                          تکالیف کلاس
                        </button>
                      </div>
                    </div>
                  )}

                  <div key={expandedNoticeKind} className="t-tab-panel flex-1 overflow-y-auto space-y-2.5 pl-1 pt-1">
                    {items.length > 0 ? (
                      items.map((item) => {
                        const isHighlighted = item.id === selectedNoticeId;
                        return (
                          <div
                            key={item.id}
                            className={`p-3.5 rounded-2xl border transition ${
                              isHighlighted
                                ? 'bg-[#3b82f6]/[0.08] border-[#3b82f6]/45 shadow-xs'
                                : 'bg-white/80 border-gray-200/80 hover:border-[#3b82f6]/35'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="text-sm font-bold text-gray-900 leading-snug">
                                {item.title}
                              </div>
                              <span
                                className={`shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                                  item.status === 'مهم'
                                    ? 'bg-rose-500/12 text-rose-600'
                                    : item.status === 'تکلیف'
                                    ? 'bg-[#3b82f6]/12 text-[#3b82f6]'
                                    : 'bg-sky-500/12 text-sky-700'
                                }`}
                              >
                                {item.status}
                              </span>
                            </div>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                              <span className="font-semibold text-gray-700">
                                {activeGroup.teacher}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <CalendarDays className="size-3.5 text-[#3b82f6]" />
                                موعد: {item.date}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="py-10 text-center text-sm text-gray-500">
                        {isAssignments
                          ? 'برای این کلاس تاکنون تکلیفی ثبت نشده است.'
                          : 'برای این کلاس اطلاعیه مهمی ثبت نشده است.'}
                      </div>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Delete Confirmation Liquid Glass Dialog (exact match to StudentTeachersQA.jsx) */}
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
            آیا مطمئن هستید که می‌خواهید پیام «
            {(() => {
              const label = getMessagePreviewText(deleteTarget);
              return label.length > 48 ? `${label.slice(0, 48)}...` : label;
            })()}
            » را حذف کنید؟ این عمل قابل بازگشت نیست.
          </GlassDialogDescription>
          <GlassDialogFooter className="flex-row-reverse justify-start gap-2.5 pt-2">
            <GlassDialogClose variant="quiet">انصراف</GlassDialogClose>
            <GlassDialogClose variant="destructive" onClick={handleConfirmDelete}>
              بله، حذف شود
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  );
}

export default StudentClassGroup;
