import React from 'react';
import { Skeleton } from './skeleton';

/**
 * ReUI @reui/c-skeleton-3 text-paragraph pattern adapted for
 * Telegram-style grouped class chat bubbles (avatar at bottom-left,
 * sharp bottom-left corner on the last bubble of each sender burst).
 */
function TextParagraphSkeleton({
  variant = 'other',
  lines = 3,
}: {
  variant?: 'other' | 'self';
  lines?: 2 | 3;
}) {
  const barTone =
    variant === 'self'
      ? 'bg-white/30 dark:bg-white/25'
      : 'bg-gray-200/90 dark:bg-gray-700/80';

  if (lines === 2) {
    return (
      <div dir="rtl" className="w-full flex flex-col gap-2">
        <Skeleton className={`h-3.5 w-full ${barTone}`} />
        <Skeleton className={`h-3.5 w-5/6 ${barTone}`} />
      </div>
    );
  }

  return (
    <div dir="rtl" className="w-full flex flex-col gap-2">
      <Skeleton className={`h-3.5 w-full ${barTone}`} />
      <Skeleton className={`h-3.5 w-full ${barTone}`} />
      <Skeleton className={`h-3.5 w-3/4 ${barTone}`} />
      <div className="mt-2.5 flex flex-col gap-2">
        <Skeleton className={`h-3.5 w-full ${barTone}`} />
        <Skeleton className={`h-3.5 w-5/6 ${barTone}`} />
      </div>
    </div>
  );
}

export function ChatMessageSkeleton() {
  return (
    <div
      dir="ltr"
      aria-busy="true"
      aria-label="در حال بارگذاری پیام‌ها"
      className="flex flex-col gap-5 py-2 select-none"
    >
      {/* Sender burst 1 (white bubbles, 2 consecutive messages) */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-end gap-3">
          <div className="w-9 shrink-0" aria-hidden="true" />
          <div className="w-full max-w-[340px] rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/75 dark:border-gray-700/60 px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div dir="rtl" className="mb-2.5">
              <Skeleton className="h-3 w-24 bg-[#3754AA]/18 dark:bg-[#8BA4EE]/25" />
            </div>
            <TextParagraphSkeleton variant="other" lines={2} />
          </div>
        </div>

        <div className="flex items-end gap-3">
          <Skeleton className="w-9 h-9 rounded-full shrink-0 bg-gray-200 dark:bg-gray-700" />
          <div className="w-full max-w-[360px] rounded-2xl rounded-bl-none bg-white dark:bg-gray-800 border border-gray-200/75 dark:border-gray-700/60 px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <TextParagraphSkeleton variant="other" lines={3} />
          </div>
        </div>
      </div>

      {/* Sender burst 2 (brand blue bubbles, 2 consecutive messages) */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-end gap-3">
          <div className="w-9 shrink-0" aria-hidden="true" />
          <div className="w-full max-w-[320px] rounded-2xl bg-[#3754AA]/85 dark:bg-[#3754AA]/75 px-4 py-3.5">
            <div dir="rtl" className="mb-2.5">
              <Skeleton className="h-3 w-20 bg-white/35" />
            </div>
            <TextParagraphSkeleton variant="self" lines={2} />
          </div>
        </div>

        <div className="flex items-end gap-3">
          <Skeleton className="w-9 h-9 rounded-full shrink-0 bg-[#3754AA]/30 dark:bg-[#3754AA]/45" />
          <div className="w-full max-w-[340px] rounded-2xl rounded-bl-none bg-[#3754AA]/85 dark:bg-[#3754AA]/75 px-4 py-3.5">
            <TextParagraphSkeleton variant="self" lines={2} />
          </div>
        </div>
      </div>

      {/* Sender burst 3 (single classmate message) */}
      <div className="flex items-end gap-3">
        <Skeleton className="w-9 h-9 rounded-full shrink-0 bg-gray-200 dark:bg-gray-700" />
        <div className="w-full max-w-[350px] rounded-2xl rounded-bl-none bg-white dark:bg-gray-800 border border-gray-200/75 dark:border-gray-700/60 px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div dir="rtl" className="mb-2.5">
            <Skeleton className="h-3 w-28 bg-gray-300/80 dark:bg-gray-600/70" />
          </div>
          <TextParagraphSkeleton variant="other" lines={3} />
        </div>
      </div>
    </div>
  );
}

export default ChatMessageSkeleton;
