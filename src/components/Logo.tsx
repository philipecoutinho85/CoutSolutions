import React from 'react';

export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* S Logo Icon */}
      <g transform="translate(10, 10) scale(0.8)">
        {/* Top Teal Part */}
        <path d="M60 0 C 26.86 0 0 26.86 0 60 L 0 70 L 25 70 L 25 60 C 25 40.67 40.67 25 60 25 L 80 25 L 80 0 L 60 0 Z" fill="#4bb5b8" />
        <path d="M80 0 L 100 20 L 80 40 L 80 25 L 60 25 C 40.67 25 25 40.67 25 60 L 25 70 L 0 70 L 0 60 C 0 26.86 26.86 0 60 0 L 80 0 Z" fill="#4bb5b8" />
        {/* Bottom Pink Part */}
        <path d="M40 100 C 73.14 100 100 73.14 100 40 L 100 30 L 75 30 L 75 40 C 75 59.33 59.33 75 40 75 L 20 75 L 20 100 L 40 100 Z" fill="#ff3b68" />
        <path d="M20 100 L 0 80 L 20 60 L 20 75 L 40 75 C 59.33 75 75 59.33 75 40 L 75 30 L 100 30 L 100 40 C 100 73.14 73.14 100 40 100 L 20 100 Z" fill="#ff3b68" />
      </g>
      
      {/* COUT Text */}
      <text x="110" y="65" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="42" fill="#ff3b68" letterSpacing="2">COUT</text>
      
      {/* SOLUTIONS Text */}
      <text x="250" y="65" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="42" fill="#7b618f" letterSpacing="1">SOLUTIONS</text>
    </svg>
  );
}
