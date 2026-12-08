import React from 'react';

interface JasnoLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const JasnoLogo: React.FC<JasnoLogoProps> = ({
  variant = 'dark',
  className = 'h-9 w-auto',
}) => {
  const mainColor = variant === 'light' ? '#FFFFFF' : '#142D48';
  const goldColor = '#E9B938';

  return (
    <svg
      viewBox="0 0 260 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="JASNO logo"
      role="img"
    >
      {/* Upper gold swoosh */}
      <path
        d="M66 23C112 4 176 2 216 18C226 22 230 29 224 35L210 31C212 27 207 22 195 19C162 11 108 13 66 23Z"
        fill={goldColor}
      />
      {/* Lower navy/white swoosh */}
      <path
        d="M36 62C42 75 74 82 118 75C142 71 161 63 176 54C155 62 132 67 108 69C76 71 54 67 48 58L36 62Z"
        fill={mainColor}
      />
      {/* Italic bold JASNO wordmark */}
      <text
        x="18"
        y="59"
        fill={mainColor}
        fontFamily="Manrope, Inter, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="50"
        letterSpacing="-1.5"
      >
        JASNO
      </text>
      {/* Gold tilted square period */}
      <polygon points="212,51 224,51 221,62 209,62" fill={goldColor} />
    </svg>
  );
};
