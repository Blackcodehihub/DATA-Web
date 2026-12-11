import React, { useId } from 'react';

export default function BrandLogo({ variant = 'light', className = 'w-10 h-10' }) {
  const clipId = useId();
  const isDark = variant === 'dark';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className} shrink-0`}
      role="img"
      aria-label="D.A.T.A. Official Logo"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="60" cy="60" r="52" />
        </clipPath>
      </defs>
      <circle
        cx="60"
        cy="60"
        r="54"
        fill={isDark ? '#123B32' : '#FFFFFF'}
        stroke={isDark ? '#FFFFFF' : '#123B32'}
        strokeWidth="5"
      />
      <g clipPath={`url(#${clipId})`}>
        {/* Rising Sun & Rays */}
        <g fill="#D99B54">
          <polygon points="60,54 32,12 40,10" />
          <polygon points="60,54 14,26 20,20" />
          <polygon points="60,54 6,46 8,38" />
          <polygon points="60,54 88,12 80,10" />
          <polygon points="60,54 106,26 100,20" />
          <polygon points="60,54 114,46 112,38" />
          <circle cx="71" cy="52" r="17" />
        </g>
        {/* Compass Star */}
        <path
          d="M60 12 L62.6 20.4 L71 23 L62.6 25.6 L60 34 L57.4 25.6 L49 23 L57.4 20.4 Z"
          fill={isDark ? '#FFFFFF' : '#123B32'}
        />
        {/* Dalaguete Mountain Peaks */}
        <path
          d="M4 82 L44 43 L68 67 L84 52 L116 82 Z"
          fill={isDark ? '#123B32' : '#FFFFFF'}
          stroke={isDark ? '#FFFFFF' : '#123B32'}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M44 43 L49 62 L35 76"
          fill="none"
          stroke={isDark ? '#FFFFFF' : '#123B32'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M84 52 L88 66"
          fill="none"
          stroke={isDark ? '#FFFFFF' : '#123B32'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Coastal Ocean Waves */}
        <path
          d="M4 79 C26 70, 48 88, 72 79 C92 72, 104 77, 118 82 L118 118 L4 118 Z"
          fill={isDark ? '#24745C' : '#E7F0E9'}
          stroke={isDark ? '#FFFFFF' : '#123B32'}
          strokeWidth="4.5"
        />
        <path
          d="M4 92 C28 84, 52 101, 76 92 C94 86, 106 90, 118 95"
          fill="none"
          stroke={isDark ? '#E7F0E9' : '#123B32'}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M12 104 C34 98, 56 112, 82 104 C98 99, 108 102, 116 105"
          fill="none"
          stroke={isDark ? '#E7F0E9' : '#123B32'}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="none"
        stroke={isDark ? '#FFFFFF' : '#123B32'}
        strokeWidth="5"
      />
    </svg>
  );
}
