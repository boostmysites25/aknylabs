import React from "react";

const ClientCentricIcon = ({ className = "", width = 56, height = 56, title = "Client-Centric Approach" }) => (
  <svg role="img" aria-label={title} width={width} height={height} viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="16" stroke="currentColor" strokeWidth="2" />
    <path d="M24 28 q8-10 16 0" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="28" cy="34" r="2" fill="currentColor" />
    <circle cx="36" cy="34" r="2" fill="currentColor" />
    <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="2" opacity="0.15">
      <animate attributeName="r" values="8;11;8" dur="2.2s" repeatCount="indefinite" />
    </circle>
    <circle cx="10" cy="32" r="3" fill="currentColor">
      <animateMotion dur="4s" repeatCount="indefinite" path="M0 0 L14 -10 L22 0 L14 10 Z" />
    </circle>
  </svg>
);

export default ClientCentricIcon;


