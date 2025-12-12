import React, { useEffect, useRef, useState } from 'react';

export const HomeMission: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#050505] text-white py-24 border-b border-white/10 relative overflow-hidden">
      {/* Abstract Background Texture */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
         <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0 0 L100 100 L100 0 Z" fill="none" stroke="white" strokeWidth="0.5" />
           <path d="M20 0 L100 80" fill="none" stroke="white" strokeWidth="0.5" />
           <path d="M40 0 L100 60" fill="none" stroke="white" strokeWidth="0.5" />
           <path d="M60 0 L100 40" fill="none" stroke="white" strokeWidth="0.5" />
         </svg>
      </div>

      <div 
        ref={ref} 
        className={`max-w-[1400px] mx-auto px-6 relative z-10 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="md:w-1/2">
             <div className="inline-block px-3 py-1 border border-[#FF6600] text-[#FF6600] font-mono text-xs rounded-full mb-8">
                MISSION_STATEMENT_V2.0
             </div>
             <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[1.1] mb-8">
               Marketing is <br/>
               <span className="text-transparent stroke-text">Science.</span>
             </h2>
             <p className="text-gray-400 text-lg leading-relaxed mb-8">
               Sustainable growth isn't an accident. It's a calculated result. 
               We don't rely on intuition alone. We rely on comprehensive data analysis, 
               market intelligence, and proven frameworks that drive predictable outcomes 
               for our partners.
             </p>
             <button className="text-[#FF6600] font-mono text-sm border-b border-[#FF6600] pb-1 hover:text-white hover:border-white transition-colors">
               READ OUR PHILOSOPHY
             </button>
          </div>
          
          <div className="md:w-1/2 w-full">
             <div className="bg-[#111] border border-white/10 p-8 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                   <div className="w-16 h-16 border-t-2 border-r-2 border-[#FF6600] rounded-tr-xl"></div>
                </div>

                <h3 className="font-mono text-sm text-gray-500 mb-6 uppercase border-b border-white/10 pb-4">Comparison Matrix</h3>
                <div className="space-y-6 relative z-10">
                   <div className="flex justify-between items-center group">
                      <span className="text-gray-500 font-mono text-sm group-hover:text-white transition-colors">Traditional Agencies</span>
                      <span className="text-white font-bold uppercase">Guesswork</span>
                   </div>
                   <div className="flex justify-between items-center group">
                      <span className="text-[#FF6600] font-mono text-sm font-bold">Trendzeta</span>
                      <span className="text-[#FF6600] font-bold uppercase">Precision</span>
                   </div>
                   <div className="w-full h-px bg-white/10 my-4"></div>
                   <div className="flex justify-between items-center group">
                      <span className="text-gray-500 font-mono text-sm group-hover:text-white transition-colors">Their Focus</span>
                      <span className="text-white font-bold uppercase">Likes & Views</span>
                   </div>
                   <div className="flex justify-between items-center group">
                      <span className="text-[#FF6600] font-mono text-sm font-bold">Our Focus</span>
                      <span className="text-[#FF6600] font-bold uppercase">ROI & LTV</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};