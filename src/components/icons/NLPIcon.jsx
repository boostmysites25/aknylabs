import React from "react";

const NLPIcon = ({ className = "", width = 75, height = 75, title = "Animated NLP speech bubble icon" }) => {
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
      {/* Speech bubble */}
      <path d="M14 18 h36 a6 6 0 0 1 6 6 v10 a6 6 0 0 1 -6 6 h-14 l-8 6 v-6 h-14 a6 6 0 0 1 -6 -6 v-10 a6 6 0 0 1 6 -6 z" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.06" />
      {/* Waveform */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="20" y1="32" x2="20" y2="28">
          <animate attributeName="y2" values="28;24;28" dur="1.6s" repeatCount="indefinite" />
        </line>
        <line x1="26" y1="32" x2="26" y2="22">
          <animate attributeName="y2" values="22;18;22" dur="1.6s" begin="0.2s" repeatCount="indefinite" />
        </line>
        <line x1="32" y1="32" x2="32" y2="28">
          <animate attributeName="y2" values="28;24;28" dur="1.6s" begin="0.4s" repeatCount="indefinite" />
        </line>
        <line x1="38" y1="32" x2="38" y2="20">
          <animate attributeName="y2" values="20;16;20" dur="1.6s" begin="0.6s" repeatCount="indefinite" />
        </line>
        <line x1="44" y1="32" x2="44" y2="26">
          <animate attributeName="y2" values="26;22;26" dur="1.6s" begin="0.8s" repeatCount="indefinite" />
        </line>
      </g>
    </svg>
  );
};

export default NLPIcon;


