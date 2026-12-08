import React from 'react';
import {
  File,
  FileArchive,
  FileCode,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export type AttachmentOrientation = 'horizontal' | 'vertical';
export type AttachmentTone = 'default' | 'brand';

const AttachmentContext = React.createContext<{
  orientation: AttachmentOrientation;
  tone: AttachmentTone;
}>({
  orientation: 'horizontal',
  tone: 'default',
});

export function formatPersianFileSize(bytes?: number | null): string {
  if (!bytes || Number.isNaN(bytes) || bytes <= 0) return '';
  const fmt = (n: number, maxDigits = 0) =>
    new Intl.NumberFormat('fa-IR', { maximumFractionDigits: maxDigits }).format(n);

  if (bytes < 1024) return `${fmt(bytes)} بایت`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${fmt(Math.round(kb))} کیلوبایت`;
  const mb = kb / 1024;
  return `${fmt(mb, 1)} مگابایت`;
}

export function getAttachmentExt(name = '', mime = ''): string {
  const dot = name.lastIndexOf('.');
  if (dot !== -1 && dot < name.length - 1) {
    return name.slice(dot + 1).toUpperCase().slice(0, 6);
  }
  if (mime.includes('/')) {
    return mime.split('/')[1].toUpperCase().slice(0, 6);
  }
  return 'FILE';
}

export function isImageAttachment(mime = '', name = ''): boolean {
  if (mime.startsWith('image/')) return true;
  return /\.(png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(name);
}

export function getAttachmentIconComponent(mime = '', name = '') {
  const lower = name.toLowerCase();
  if (isImageAttachment(mime, name)) return ImageIcon;
  if (/\.(xlsx?|csv|ods|numbers)$/.test(lower) || mime.includes('spreadsheet') || mime.includes('csv')) {
    return FileSpreadsheet;
  }
  if (/\.(zip|rar|7z|tar|gz)$/.test(lower) || mime.includes('zip') || mime.includes('compressed')) {
    return FileArchive;
  }
  if (/\.(js|jsx|ts|tsx|py|html|css|json|xml|md)$/.test(lower)) {
    return FileCode;
  }
  if (/\.(pdf|docx?|txt|rtf|pptx?)$/.test(lower) || mime.includes('pdf') || mime.includes('document') || mime.includes('text')) {
    return FileText;
  }
  return File;
}

export interface AttachmentProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: AttachmentOrientation;
  tone?: AttachmentTone;
  cornerFlush?: boolean;
}

export function Attachment({
  orientation = 'horizontal',
  tone = 'default',
  cornerFlush = false,
  className,
  children,
  ...props
}: AttachmentProps) {
  const isVertical = orientation === 'vertical';
  const isBrand = tone === 'brand';

  return (
    <AttachmentContext.Provider value={{ orientation, tone }}>
      <div
        data-slot="attachment"
        data-orientation={orientation}
        dir="rtl"
        className={cn(
          'group/attachment relative overflow-hidden transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]',
          cornerFlush ? 'rounded-2xl rounded-bl-none' : 'rounded-2xl',
          isVertical
            ? 'flex w-full max-w-[244px] flex-col'
            : 'flex w-full min-w-[230px] max-w-[340px] items-center gap-3 px-3 py-2.5',
          isBrand
            ? 'bg-[#3754AA] text-white border border-white/15 shadow-[0_2px_10px_rgba(55,84,170,0.22)]'
            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200/80 dark:border-gray-700/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
          className
        )}
        {...props}
      >
        {children}
      </div>
    </AttachmentContext.Provider>
  );
}

export interface AttachmentMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'icon' | 'image';
}

export function AttachmentMedia({
  variant = 'icon',
  className,
  children,
  ...props
}: AttachmentMediaProps) {
  const { orientation, tone } = React.useContext(AttachmentContext);
  const isBrand = tone === 'brand';

  if (variant === 'image') {
    return (
      <div
        data-slot="attachment-media"
        data-variant="image"
        className={cn(
          'relative w-full overflow-hidden bg-gray-100 dark:bg-gray-900/70',
          orientation === 'vertical' ? 'aspect-square' : 'size-11 rounded-xl shrink-0',
          '[&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:transition-transform [&>img]:duration-300 group-hover/attachment:[&>img]:scale-[1.03]',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      data-slot="attachment-media"
      data-variant="icon"
      className={cn(
        'flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors',
        isBrand
          ? 'bg-white/14 text-white border border-white/15'
          : 'bg-[#3754AA]/[0.08] dark:bg-[#3754AA]/25 text-[#3754AA] dark:text-[#A9BDF5] border border-[#3754AA]/12 dark:border-[#6A86DF]/20',
        '[&_svg]:size-[18px]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function AttachmentContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { orientation, tone } = React.useContext(AttachmentContext);
  const isBrand = tone === 'brand';

  return (
    <div
      data-slot="attachment-content"
      className={cn(
        'min-w-0 flex-1 text-right',
        orientation === 'vertical' &&
          cn(
            'px-3 py-2.5 border-t',
            isBrand
              ? 'border-white/15 bg-[#3754AA]'
              : 'border-gray-200/75 dark:border-gray-700/70 bg-white dark:bg-gray-800'
          ),
        className
      )}
      {...props}
    />
  );
}

export function AttachmentTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { tone } = React.useContext(AttachmentContext);
  const isBrand = tone === 'brand';

  return (
    <div
      data-slot="attachment-title"
      className={cn(
        'truncate text-xs sm:text-[13px] font-bold leading-snug',
        isBrand ? 'text-white' : 'text-gray-800 dark:text-gray-100',
        className
      )}
      {...props}
    />
  );
}

export function AttachmentDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { tone } = React.useContext(AttachmentContext);
  const isBrand = tone === 'brand';

  return (
    <div
      data-slot="attachment-description"
      className={cn(
        'mt-0.5 truncate text-[11px] font-medium tabular-nums',
        isBrand ? 'text-white/75' : 'text-gray-500 dark:text-gray-400',
        className
      )}
      {...props}
    />
  );
}

export function AttachmentActions({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn('flex shrink-0 items-center gap-1', className)}
      {...props}
    />
  );
}

export interface AttachmentActionProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'secondary' | 'ghost';
}

export function AttachmentAction({
  variant = 'secondary',
  className,
  type = 'button',
  ...props
}: AttachmentActionProps) {
  const { tone } = React.useContext(AttachmentContext);
  const isBrand = tone === 'brand';

  return (
    <button
      type={type}
      data-slot="attachment-action"
      className={cn(
        'inline-flex size-8 items-center justify-center rounded-xl transition-all duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3754AA]/40 active:scale-[0.95] [&_svg]:size-4',
        variant === 'secondary'
          ? isBrand
            ? 'bg-white/14 text-white hover:bg-white/24 border border-white/15'
            : 'bg-gray-100 dark:bg-gray-700/80 text-gray-600 dark:text-gray-200 hover:bg-[#3754AA]/12 hover:text-[#3754AA] dark:hover:bg-[#3754AA]/30 dark:hover:text-[#A9BDF5] border border-gray-200/70 dark:border-gray-600/60'
          : isBrand
            ? 'text-white/85 hover:bg-white/15 hover:text-white'
            : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/70 hover:text-gray-800 dark:hover:text-gray-100',
        className
      )}
      {...props}
    />
  );
}
