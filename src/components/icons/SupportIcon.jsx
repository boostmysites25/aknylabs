import React from "react";

const SupportIcon = ({ className = "", width = 56, height = 56, title = "Dedicated Support" }) => (
  <svg role="img" aria-label={title} width={width} height={height} viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="18" width="36" height="26" rx="6" stroke="currentColor" strokeWidth="2" />
    <rect x="20" y="30" width="24" height="6" rx="3" fill="currentColor" opacity="0.25">
      <animate attributeName="width" values="24;16;24" dur="1.6s" repeatCount="indefinite" />
    </rect>
    <circle cx="32" cy="46" r="4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export default SupportIcon;


