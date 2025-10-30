import React from "react";

const DataAnalyticsIcon = ({ className = "", width = 75, height = 75, title = "Animated analytics pie/donut icon" }) => {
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
      {/* Donut chart */}
      <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="2" opacity="0.15" />
      <path d="M32 18 A14 14 0 0 1 46 32" stroke="currentColor" strokeWidth="4" fill="none">
        <animateTransform attributeName="transform" type="rotate" from="0 32 32" to="360 32 32" dur="4s" repeatCount="indefinite" />
      </path>
      {/* Needle */}
      <line x1="32" y1="32" x2="46" y2="32" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" values="0 32 32; 45 32 32; 0 32 32" dur="2.2s" repeatCount="indefinite" />
      </line>
    </svg>
  );
};

export default DataAnalyticsIcon;


