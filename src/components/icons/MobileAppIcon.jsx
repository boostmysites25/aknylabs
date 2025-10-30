import React from "react";

const MobileAppIcon = ({ className = "", width = 50, height = 50, title = "Animated smartphone icon" }) => {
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
      <rect x="16" y="6" width="32" height="52" rx="6" ry="6" stroke="currentColor" strokeWidth="2" />
      <rect x="20" y="12" width="24" height="38" rx="2" ry="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="54" r="2" fill="currentColor" />
      {/* Animated signal bars */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="24" y1="44" x2="24" y2="30">
          <animate attributeName="y2" values="44;26;44" dur="1.8s" repeatCount="indefinite" />
        </line>
        <line x1="32" y1="44" x2="32" y2="26">
          <animate attributeName="y2" values="44;20;44" dur="1.8s" begin="0.2s" repeatCount="indefinite" />
        </line>
        <line x1="40" y1="44" x2="40" y2="34">
          <animate attributeName="y2" values="44;24;44" dur="1.8s" begin="0.4s" repeatCount="indefinite" />
        </line>
      </g>
      {/* Subtle screen glow */}
      <rect x="20" y="12" width="24" height="38" rx="2" ry="2" fill="currentColor" opacity="0.05">
        <animate attributeName="opacity" values="0.05;0.15;0.05" dur="2.5s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
};

export default MobileAppIcon;


