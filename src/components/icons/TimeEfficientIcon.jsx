import React from "react";

const TimeEfficientIcon = ({ className = "", width = 56, height = 56, title = "Affordable & Time Efficient" }) => (
  <svg role="img" aria-label={title} width={width} height={height} viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="2" />
    <line x1="32" y1="32" x2="32" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <animateTransform attributeName="transform" type="rotate" values="0 32 32;360 32 32" dur="6s" repeatCount="indefinite" />
    </line>
    <line x1="32" y1="32" x2="44" y2="32" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <animateTransform attributeName="transform" type="rotate" values="0 32 32;360 32 32" dur="2s" repeatCount="indefinite" />
    </line>
    <path d="M16 48 c8 4 24 4 32 0" stroke="currentColor" strokeWidth="2" opacity="0.25" />
  </svg>
);

export default TimeEfficientIcon;


