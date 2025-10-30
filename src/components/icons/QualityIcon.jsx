import React from "react";

const QualityIcon = ({ className = "", width = 56, height = 56, title = "Commitment to Quality" }) => (
  <svg role="img" aria-label={title} width={width} height={height} viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 10 L40 20 L54 22 L44 32 L46 46 L32 40 L18 46 L20 32 L10 22 L24 20 Z" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.07" />
    <path d="M24 32 L30 38 L42 26" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="2s" repeatCount="indefinite" />
    </path>
  </svg>
);

export default QualityIcon;


