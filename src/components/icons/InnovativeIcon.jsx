import React from "react";

const InnovativeIcon = ({ className = "", width = 56, height = 56, title = "Innovative Problem Solvers" }) => (
  <svg role="img" aria-label={title} width={width} height={height} viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 28 a8 8 0 1 1 16 0 c0 6 -8 8 -8 14" stroke="currentColor" strokeWidth="2" fill="none" />
    <rect x="30" y="44" width="4" height="6" rx="1" fill="currentColor" />
    <circle cx="32" cy="22" r="2" fill="currentColor">
      <animate attributeName="r" values="2;3;2" dur="1.6s" repeatCount="indefinite" />
    </circle>
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="32" y1="10" x2="32" y2="14" />
      <line x1="18" y1="22" x2="22" y2="22" />
      <line x1="42" y1="22" x2="46" y2="22" />
      <line x1="22" y1="14" x2="24" y2="16" />
      <line x1="40" y1="14" x2="38" y2="16" />
    </g>
  </svg>
);

export default InnovativeIcon;


