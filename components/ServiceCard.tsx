import React from 'react';

export interface ServiceCardProps {
  number: string;
  title: string;
  desc: string;
  tags: string[];
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ number, title, desc, tags }) => (
  <div className="group relative border-t border-white/20 py-12 hover:bg-white/5 transition-colors cursor-crosshair">
    <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-12 gap-6 md:gap-8 items-start">
      <div className="md:col-span-2 font-mono text-[#FF6600] text-xl">
        {number}
      </div>
      <div className="md:col-span-6">
        <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 group-hover:text-[#FF6600] transition-colors uppercase">
          {title}
        </h3>
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl">
          {desc}
        </p>
      </div>
      <div className="md:col-span-4 flex flex-wrap gap-2 justify-start md:justify-end content-start mt-4 md:mt-0">
        {tags.map((tag, i) => (
          <span key={i} className="px-3 py-1 border border-white/20 rounded-full text-[10px] sm:text-xs font-mono text-gray-400 uppercase">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);