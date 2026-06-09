import React from 'react';

interface ZigiwigiLogoProps {
  className?: string;
  theme?: 'light' | 'dark';
  width?: string | number;
  height?: string | number;
}

export default function ZigiwigiLogo({
  className = '',
  theme = 'light',
  width = 175,
  height = 'auto',
}: ZigiwigiLogoProps) {
  // text color based on theme
  const textColor = theme === 'light' ? '#0A0A0A' : '#FFFFFF';
  
  return (
    <div 
      className={`inline-block select-none ${className}`} 
      style={{ width, height, aspectRatio: '2.5 / 1' }}
      id="zigiwigi_logo_container"
    >
      <svg
        viewBox="0 0 330 135"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        id="zigiwigi_svg_logo"
      >
        {/* UPPER PORTION: "ZIGIWIGI®" */}
        
        {/* CUSTOM "Z" WITH ORGANIC LEAF DIAGONAL */}
        <g id="letter-z">
          {/* Top Bar of Z */}
          <path 
            d="M 12 18 H 52 V 29 H 12 Z" 
            fill={textColor} 
          />
          
          {/* Leaf Diagonal - Left/Lighter green side */}
          <path 
            d="M 12 70 C 14 52, 28 32, 52 18 C 41 35, 25 55, 12 70 Z" 
            fill="#22C55E" 
          />
          
          {/* Leaf Diagonal - Right/Darker green side */}
          <path 
            d="M 52 18 C 50 36, 36 56, 12 70 C 23 53, 39 33, 52 18 Z" 
            fill="#15803D" 
          />
          
          {/* Leaf Diagonal - Midrib separator */}
          <path 
            d="M 12 70 C 22 53, 37 34, 52 18" 
            stroke="#FFFFFF" 
            strokeWidth="1.2" 
            strokeLinecap="round" 
            fill="none" 
          />
          
          {/* Bottom Bar of Z */}
          <path 
            d="M 12 59 H 52 V 70 H 12 Z" 
            fill={textColor} 
          />
        </g>

        {/* REST OF THE LETTERS: "IGIWIGI" */}
        <text
          x="62"
          y="70"
          fill={textColor}
          fontFamily="'Plus Jakarta Sans', 'Arial Black', -apple-system, sans-serif"
          fontWeight="900"
          fontSize="57"
          letterSpacing="0.5"
          id="text-igiwigi"
        >
          IGIWIGI
        </text>

        {/* REGISTERED TRADEMARK SYMBOL ® */}
        <text
          x="315"
          y="32"
          fill={textColor}
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="bold"
          fontSize="14"
          id="trademark_registered"
        >
          ®
        </text>

        {/* LOWER PORTION: GREEN ORGANIC LEAF BANNER */}
        <g id="leaf-banner">
          {/* Large Leaf Shaped Banner */}
          <path
            d="M 10 114 C 24 100, 42 75, 75 75 H 295 C 308 75, 318 85, 318 97 C 318 111, 308 114, 295 114 H 55 C 38 114, 24 121, 10 114 Z"
            fill="#22C55E"
          />
          
          {/* Organic Leaf-vein Stem Accent in the left curve */}
          <path
            d="M 22 114 C 36 112, 46 104, 56 94"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          
          {/* TEXT INSIDE BANNER: "DIGITAL MARKETING" */}
          <text
            x="184"
            y="102"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="18"
            letterSpacing="2.2"
            textAnchor="middle"
            id="text-digital-marketing"
          >
            DIGITAL MARKETING
          </text>
        </g>
      </svg>
    </div>
  );
}
