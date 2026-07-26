import React from 'react';

export const Logo = ({ className = "w-8 h-8", ...props }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Outer Glow / Radar ring */}
      <circle cx="12" cy="12" r="10" stroke="#118C8C" strokeWidth="1.5" strokeOpacity="0.4" />
      {/* Inner Ring */}
      <circle cx="12" cy="12" r="6" stroke="#BAD9CE" strokeWidth="1.5" strokeOpacity="0.8" strokeDasharray="2 2" />
      {/* The "Eye" pupil */}
      <circle cx="12" cy="12" r="3" fill="#F2BB16" />
      
      {/* Target Crosshairs */}
      <path d="M12 2V6M12 18V22M2 12H6M18 12H22" stroke="#0E6973" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Diamond highlight */}
      <path d="M12 8L13 11H16L13.5 13L14.5 16L12 14L9.5 16L10.5 13L8 11H11L12 8Z" fill="#BF820F" fillOpacity="0.4" />
    </svg>
  );
};
