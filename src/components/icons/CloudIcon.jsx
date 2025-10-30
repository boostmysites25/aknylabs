import React from "react";

const CloudIcon = ({ className = "", width = 75, height = 75, title = "Animated cloud icon" }) => {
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
      <path
        d="M22 46h24a10 10 0 0 0 0-20 14 14 0 0 0-27.3 2.5A9 9 0 0 0 22 46Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M22 46h24a10 10 0 0 0 0-20 14 14 0 0 0-27.3 2.5A9 9 0 0 0 22 46Z" stroke="currentColor" strokeWidth="2" />
      {/* Moving arrow to imply migration */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 34 h12">
          <animate attributeName="d" dur="2s" repeatCount="indefinite" values="M18 34 h12; M18 34 h16; M18 34 h12" />
        </path>
        <path d="M32 30 l6 4 -6 4">
          <animateTransform attributeName="transform" type="translate" values="0 0; 4 0; 0 0" dur="2s" repeatCount="indefinite" />
        </path>
      </g>
    </svg>
  );
};

export default CloudIcon;


