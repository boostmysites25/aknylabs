import React from "react";

const WebDevIcon = ({ className = "", width = 50, height = 50, title = "Animated web development browser icon" }) => {
  return (
    <svg
      role="img"
      aria-label={title}
      width={width}
      height={height}
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Browser frame */}
      <rect x="8" y="12" width="48" height="40" rx="4" stroke="currentColor" strokeWidth="2" />
      <rect x="8" y="12" width="48" height="8" rx="4" fill="currentColor" opacity="0.15" />
      <g fill="currentColor">
        <circle cx="14" cy="16" r="2" />
        <circle cx="20" cy="16" r="2" />
        <circle cx="26" cy="16" r="2" />
      </g>
      {/* Code brackets */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 28 L20 32 L26 36" />
        <path d="M38 28 L44 32 L38 36" />
        <line x1="30" y1="28" x2="34" y2="36">
          <animate attributeName="x1" values="30;31;30" dur="2s" repeatCount="indefinite" />
          <animate attributeName="y2" values="36;35;36" dur="2s" repeatCount="indefinite" />
        </line>
      </g>
      {/* Blinking cursor */}
      <rect x="46" y="28" width="2" height="12" fill="currentColor">
        <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
      </rect>
      {/* Subtle content shimmer */}
      <rect x="12" y="40" width="40" height="6" rx="2" fill="currentColor" opacity="0.08">
        <animate attributeName="x" values="12;10;12" dur="2.4s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
};

export default WebDevIcon;


