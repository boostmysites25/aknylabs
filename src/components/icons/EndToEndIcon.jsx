import React from "react";

const EndToEndIcon = ({ className = "", width = 56, height = 56, title = "End-to-End Solutions" }) => (
  <svg role="img" aria-label={title} width={width} height={height} viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="20" width="16" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
    <rect x="40" y="20" width="16" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M24 32 H40" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
    <defs>
      <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse">
        <path d="M0 0 L6 3 L0 6 Z" fill="currentColor" />
      </marker>
    </defs>
    <circle cx="32" cy="32" r="3" fill="currentColor">
      <animate attributeName="r" values="3;5;3" dur="1.6s" repeatCount="indefinite" />
    </circle>
  </svg>
);

export default EndToEndIcon;


