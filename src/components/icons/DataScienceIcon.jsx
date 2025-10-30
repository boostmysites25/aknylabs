import React from "react";

const DataScienceIcon = ({ className = "", width = 75, height = 75, title = "Animated data science chart icon" }) => {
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
      {/* Axes */}
      <path d="M12 48 H52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 48 V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Bars */}
      <g fill="currentColor" opacity="0.2">
        <rect x="16" y="32" width="6" height="16">
          <animate attributeName="y" values="32;28;32" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="height" values="16;20;16" dur="1.8s" repeatCount="indefinite" />
        </rect>
        <rect x="28" y="26" width="6" height="22">
          <animate attributeName="y" values="26;22;26" dur="1.8s" begin="0.2s" repeatCount="indefinite" />
          <animate attributeName="height" values="22;26;22" dur="1.8s" begin="0.2s" repeatCount="indefinite" />
        </rect>
        <rect x="40" y="36" width="6" height="12">
          <animate attributeName="y" values="36;32;36" dur="1.8s" begin="0.4s" repeatCount="indefinite" />
          <animate attributeName="height" values="12;16;12" dur="1.8s" begin="0.4s" repeatCount="indefinite" />
        </rect>
      </g>
      {/* Trend line */}
      <path d="M16 40 L28 28 L40 34 L52 22" stroke="currentColor" strokeWidth="2" fill="none">
        <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="2.5s" repeatCount="indefinite" />
      </path>
    </svg>
  );
};

export default DataScienceIcon;


