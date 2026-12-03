import React, { useEffect, useState } from 'react';

export function SkeletonReveal({ children, delay = 380, className = '' }) {
  const [revealed, setRevealed] = useState(false);
  const [unmountSkeleton, setUnmountSkeleton] = useState(false);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => {
      setRevealed(true);
    }, delay);

    const cleanupTimer = window.setTimeout(() => {
      setUnmountSkeleton(true);
      window.dispatchEvent(new CustomEvent('klasyar:revealed'));
    }, delay + 440);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(cleanupTimer);
    };
  }, [delay]);

  return (
    <div className={`t-skel ${revealed ? 'is-revealed' : ''} ${className}`} data-state={revealed ? 'revealed' : 'loading'}>
      {!unmountSkeleton && (
        <div
          className={`t-skel-skeleton ${!revealed ? 'is-pulsing' : ''} p-4 space-y-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60`}
          aria-hidden="true"
        >
          <div className="h-5 w-1/3 rounded-lg bg-gray-200/90 dark:bg-gray-700/80" />
          <div className="h-4 w-2/3 rounded-lg bg-gray-200/75 dark:bg-gray-700/60" />
          <div className="h-24 w-full rounded-xl bg-gray-200/60 dark:bg-gray-700/50" />
        </div>
      )}
      <div className="t-skel-content">{children}</div>
    </div>
  );
}

export default SkeletonReveal;
