import React, { useEffect, useRef, useState } from 'react';

export const Stats: React.FC = () => {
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
      <section ref={ref} className="bg-white text-black py-24 border-t border-black relative">
        <div className="max-w-[1400px] mx-auto px-6">
          
          {/* Desktop Layout - Clean Horizontal Grid */}
          <div className="hidden md:grid grid-cols-4 gap-0 divide-x divide-black border-b border-black">
             {[
               { value: "400%", label: "Avg. ROI (Y1)" },
               { value: "50+", label: "Active Partners" },
               { value: "1.2M", label: "Leads Generated" },
               { value: "24/7", label: "Data Monitoring" }
             ].map((stat, index) => (
                <div 
                  key={index}
                  className={`group cursor-crosshair p-12 text-center hover:bg-black hover:text-white transition-colors duration-300 relative overflow-hidden ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
                >
                    <div className="text-7xl font-black mb-4 tracking-tighter group-hover:text-[#FF6600]">{stat.value}</div>
                    <div className="font-mono text-xs uppercase tracking-widest">{stat.label}</div>
                </div>
             ))}
          </div>

          {/* Mobile Layout - Raw Data Grid */}
          <div className={`md:hidden border border-black ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            {/* Primary Metric */}
            <div className="p-8 border-b border-black bg-black text-white">
               <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[10px] text-[#FF6600] uppercase tracking-widest">/// Key Performance</span>
                  <span className="w-2 h-2 bg-[#FF6600] rounded-full animate-pulse"></span>
               </div>
               <div className="text-7xl font-black tracking-tighter leading-none mb-2 text-[#FF6600]">400%</div>
               <div className="font-mono text-xs text-gray-400 uppercase">Average First Year ROI</div>
            </div>

            {/* Secondary Metrics Grid */}
            <div className="grid grid-cols-2 divide-x divide-black border-b border-black">
               <div className="p-6 text-center">
                  <div className="text-4xl font-black tracking-tighter mb-1">50+</div>
                  <div className="font-mono text-[10px] text-gray-500 uppercase">Partners</div>
               </div>
               <div className="p-6 text-center">
                  <div className="text-4xl font-black tracking-tighter mb-1">1.2M</div>
                  <div className="font-mono text-[10px] text-gray-500 uppercase">Leads</div>
               </div>
            </div>

            {/* Tertiary Metric */}
            <div className="p-4 flex justify-between items-center bg-gray-50">
               <div className="font-mono text-xs text-gray-500 uppercase tracking-widest">System Uptime</div>
               <div className="text-2xl font-black tracking-tighter">24/7 ACTIVE</div>
            </div>
          </div>

        </div>
      </section>
    );
};