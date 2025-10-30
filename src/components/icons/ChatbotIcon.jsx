import React from "react";

const ChatbotIcon = ({ className = "", width = 75, height = 75, title = "Animated chatbot icon" }) => {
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
      {/* Head */}
      <rect x="14" y="18" width="36" height="26" rx="6" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.06" />
      {/* Antenna */}
      <line x1="32" y1="14" x2="32" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="12" r="2" fill="currentColor">
        <animate attributeName="cy" values="12;11;12" dur="1s" repeatCount="indefinite" />
      </circle>
      {/* Eyes */}
      <g fill="currentColor">
        <circle cx="24" cy="30" r="2">
          <animate attributeName="r" values="2;1;2" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="40" cy="30" r="2">
          <animate attributeName="r" values="2;1;2" dur="2s" begin="0.2s" repeatCount="indefinite" />
        </circle>
      </g>
      {/* Mouth */}
      <rect x="24" y="36" width="16" height="4" rx="2" fill="currentColor" opacity="0.4">
        <animate attributeName="width" values="16;10;16" dur="1.6s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
};

export default ChatbotIcon;


