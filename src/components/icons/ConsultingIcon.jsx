import React from "react";

const ConsultingIcon = ({ className = "", width = 50, height = 50, title = "Animated consulting network icon" }) => {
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
      {/* Connecting lines */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
        <path d="M12 32 L24 18 L40 22 L52 12" />
        <path d="M12 32 L28 40 L40 34 L52 52" />
        <path d="M24 18 L28 40" opacity="0.7" />
        <path d="M40 22 L40 34" opacity="0.7" />
      </g>
      {/* Nodes with pulse */}
      <g fill="currentColor">
        <circle cx="12" cy="32" r="3" />
        <circle cx="24" cy="18" r="3" />
        <circle cx="40" cy="22" r="3" />
        <circle cx="52" cy="12" r="3" />
        <circle cx="28" cy="40" r="3" />
        <circle cx="40" cy="34" r="3" />
        <circle cx="52" cy="52" r="3" />
        {/* Pulsing strategic node */}
        <g>
          <circle cx="28" cy="40" r="3" />
          <circle cx="28" cy="40" r="3" fill="currentColor" opacity="0.2">
            <animate attributeName="r" values="3;9;3" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.2;0;0.2" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      </g>
      {/* Moving indicator dot representing guidance */}
      <circle cx="12" cy="32" r="2" fill="currentColor">
        <animateMotion dur="4s" repeatCount="indefinite" path="M0 0 L12 -14 L28 -10 L40 -20 M0 0 L16 8 L28 2 L40 20" />
      </circle>
    </svg>
  );
};

export default ConsultingIcon;


