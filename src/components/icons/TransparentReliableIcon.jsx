import React from "react";

const TransparentReliableIcon = ({ className = "", width = 56, height = 56, title = "Transparent and Reliable" }) => (
  <svg role="img" aria-label={title} width={width} height={height} viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="28" r="10" stroke="currentColor" strokeWidth="2" />
    <path d="M34 28 h16 a8 8 0 0 1 0 16 h-28 a10 10 0 0 1 0-20" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M20 28 l4 4 8-8" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="2s" repeatCount="indefinite" />
    </path>
  </svg>
);

export default TransparentReliableIcon;


