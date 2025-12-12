import React, { useEffect, useRef, useState } from 'react';

export const HomeClients: React.FC = () => {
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
    <section className="bg-white text-black py-16 border-t border-gray-100">
      <div 
        ref={ref} 
        className={`max-w-[1400px] mx-auto px-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/3 text-center md:text-left">
             <h3 className="text-2xl font-black uppercase tracking-tight">Trusted by the <br/> <span className="text-[#FF6600]">Boldest Brands</span></h3>
          </div>
          <div className="md:w-2/3 flex flex-wrap justify-center md:justify-end gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Mock Logos - represented as text for this demo */}
             <div className="text-xl font-bold font-mono tracking-widest flex items-center gap-2">
                <div className="w-3 h-3 bg-black rounded-sm"></div> APEX_FINANCE
             </div>
             <div className="text-xl font-bold font-mono tracking-widest flex items-center gap-2">
                <div className="w-3 h-3 bg-black rounded-sm"></div> VELOCITY
             </div>
             <div className="text-xl font-bold font-mono tracking-widest flex items-center gap-2">
                <div className="w-3 h-3 bg-black rounded-sm"></div> NEXUS_REALTY
             </div>
             <div className="text-xl font-bold font-mono tracking-widest flex items-center gap-2">
                <div className="w-3 h-3 bg-black rounded-sm"></div> CORE_LOGIC
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};