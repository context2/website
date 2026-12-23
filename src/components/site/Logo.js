import React from 'react';

// The CXT2 mark: two lenses, blue and mint, with the overlap in the page's title colour.
export function Mark({ size = 24, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="3 3 26 26" aria-hidden="true" focusable="false">
      <circle cx="12.4" cy="16" r="9" fill="#0044f4" />
      <circle cx="19.6" cy="16" r="9" fill="#00fabe" />
      <path d="M16 7.751A9 9 0 0 1 16 24.249A9 9 0 0 1 16 7.751Z" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ className }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5em' }}>
      <Mark size={24} />
      <span style={{ fontWeight: 600, letterSpacing: '-0.02em' }}>CXT2</span>
    </span>
  );
}
