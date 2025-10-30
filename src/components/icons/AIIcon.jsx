import React from "react";

const AIIcon = ({ className = "", width = 75, height = 75, title = "Animated AI chip icon" }) => {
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
      {/* Chip body */}
      <rect x="16" y="16" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.06" />
      {/* Pins */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="24" y1="12" x2="24" y2="16" />
        <line x1="32" y1="12" x2="32" y2="16" />
        <line x1="40" y1="12" x2="40" y2="16" />
        <line x1="24" y1="48" x2="24" y2="52" />
        <line x1="32" y1="48" x2="32" y2="52" />
        <line x1="40" y1="48" x2="40" y2="52" />
        <line x1="12" y1="24" x2="16" y2="24" />
        <line x1="12" y1="32" x2="16" y2="32" />
        <line x1="12" y1="40" x2="16" y2="40" />
        <line x1="48" y1="24" x2="52" y2="24" />
        <line x1="48" y1="32" x2="52" y2="32" />
        <line x1="48" y1="40" x2="52" y2="40" />
      </g>
      {/* AI letters with pulse */}
      <g fill="currentColor" fontFamily="monospace" fontWeight="700" fontSize="12">
        <text x="24" y="36">AI</text>
      </g>
      <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="2" opacity="0.2">
        <animate attributeName="r" values="10;14;10" dur="2.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.2;0;0.2" dur="2.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
};

export default AIIcon;


