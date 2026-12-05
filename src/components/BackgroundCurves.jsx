import React from 'react';

export default function BackgroundCurves() {
  return (
    <div className="bg-decorations" aria-hidden="true">
      <svg
        viewBox="0 0 1920 1080"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          {/* Diagonal Light Beam Gradient 1 (Top-Right to Center-Left) */}
          <linearGradient id="diagonalRay1" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.38)" />
            <stop offset="25%" stopColor="rgba(255, 255, 255, 0.22)" />
            <stop offset="65%" stopColor="rgba(138, 221, 212, 0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          {/* Diagonal Light Beam Gradient 2 */}
          <linearGradient id="diagonalRay2" x1="90%" y1="0%" x2="20%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.28)" />
            <stop offset="40%" stopColor="rgba(255, 255, 255, 0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          {/* Sleek Line Accent Gradient */}
          <linearGradient id="thinLineGrad" x1="100%" y1="0%" x2="30%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.65)" />
            <stop offset="45%" stopColor="rgba(255, 255, 255, 0.35)" />
            <stop offset="85%" stopColor="rgba(8, 191, 197, 0.2)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          {/* Warm Curve Gradient for Top-Left */}
          <linearGradient id="warmCurveGrad" x1="0%" y1="0%" x2="70%" y2="80%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.35)" />
            <stop offset="40%" stopColor="rgba(255, 241, 229, 0.2)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          {/* Ambient Glows */}
          <radialGradient id="tealAmbientGlow" cx="92%" cy="14%" r="48%">
            <stop offset="0%" stopColor="rgba(8, 191, 197, 0.25)" />
            <stop offset="60%" stopColor="rgba(138, 221, 212, 0.1)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          <radialGradient id="orangeAmbientGlow" cx="8%" cy="12%" r="45%">
            <stop offset="0%" stopColor="rgba(255, 106, 26, 0.2)" />
            <stop offset="60%" stopColor="rgba(255, 155, 101, 0.08)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Ambient Color Enhancements */}
        <rect width="1920" height="1080" fill="url(#tealAmbientGlow)" />
        <rect width="1920" height="1080" fill="url(#orangeAmbientGlow)" />

        {/* Diagonal Translucent Light Sheets / Ribbons matching reference image */}
        {/* Upper-Right Broad Diagonal Light Beam */}
        <polygon
          points="1300,-100 1920,-100 1920,480 900,1080 620,1080"
          fill="url(#diagonalRay1)"
          opacity="0.45"
        />

        {/* Secondary Angled Light Polygon */}
        <polygon
          points="1550,-100 1920,-100 1920,240 1200,820 980,820"
          fill="url(#diagonalRay2)"
          opacity="0.35"
        />

        {/* Crisp Dynamic Diagonal Laser Accent Lines */}
        <line
          x1="1380"
          y1="-60"
          x2="680"
          y2="1080"
          stroke="url(#thinLineGrad)"
          strokeWidth="1.6"
        />
        <line
          x1="1620"
          y1="-60"
          x2="950"
          y2="1080"
          stroke="url(#thinLineGrad)"
          strokeWidth="1.2"
          opacity="0.75"
        />
        <line
          x1="1840"
          y1="40"
          x2="1280"
          y2="1080"
          stroke="url(#thinLineGrad)"
          strokeWidth="1.8"
          opacity="0.6"
        />

        {/* Elegant Curved Flow Lines */}
        <path
          d="M -100,240 C 450,220 920,440 1480,920"
          stroke="url(#warmCurveGrad)"
          strokeWidth="1.5"
          opacity="0.4"
        />
        <path
          d="M 500,-100 C 950,180 1350,460 1980,680"
          stroke="url(#thinLineGrad)"
          strokeWidth="2.2"
          opacity="0.5"
        />
        <path
          d="M 850,-80 C 1220,180 1560,520 2000,900"
          stroke="url(#thinLineGrad)"
          strokeWidth="1.2"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}
