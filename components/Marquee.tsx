import React from 'react';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
}

export const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left' }) => (
  <div className="relative flex overflow-hidden py-4 border-y border-white/10 bg-black select-none">
    <div className={`animate-${direction === 'right' ? 'marquee-reverse' : 'marquee'} whitespace-nowrap flex gap-8 items-center`}>
      {[...Array(10)].map((_, i) => (
        <span key={i} className="text-6xl md:text-8xl font-black stroke-text uppercase opacity-30">
          {text} <span className="text-[#FF6600] mx-4">•</span>
        </span>
      ))}
    </div>
  </div>
);