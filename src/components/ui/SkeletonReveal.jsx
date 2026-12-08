import React from 'react';

export function SkeletonReveal({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}

export default SkeletonReveal;
