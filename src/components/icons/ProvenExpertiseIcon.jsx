import React from "react";

const ProvenExpertiseIcon = ({ className = "", width = 56, height = 56, title = "Proven Expertise" }) => (
  <svg role="img" aria-label={title} width={width} height={height} viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="2" opacity="0.2" />
    <path d="M22 34 l8 6 12-16" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="2s" repeatCount="indefinite" />
    </path>
    <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="2" opacity="0.15">
      <animate attributeName="r" values="10;13;10" dur="2.2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

export default ProvenExpertiseIcon;


