import React from 'react';
import { cn } from '../../lib/utils';

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        'animate-pulse rounded-md bg-gray-200/85 dark:bg-gray-700/70',
        className
      )}
      {...props}
    />
  );
}

export default Skeleton;
