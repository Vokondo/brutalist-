import React, { useEffect, useRef, useState } from 'react';
import { Target, Cpu, BarChart3 } from 'lucide-react';

export const HomeServices: React.FC = () => {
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
    <section className="bg-[#0a0a0a] text-white py-32 relative overflow-hidden">
       {/* Decorative Elements */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF6600]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div ref={ref} className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            Strategic Framework
          </h2>
          <p className="font-mono text-[#FF6600] text-sm">
            /// GROWTH METHODOLOGY
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div 
            className={`bg-[#111] border border-white/5 p-8 hover:border-[#FF6600] transition-colors group ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}
          >
             <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-[#FF6600] transition-colors">
                <Target className="w-6 h-6 text-white" />
             </div>
             <h3 className="text-2xl font-bold uppercase mb-4">01. Market Intelligence</h3>
             <p className="text-gray-400 text-sm leading-relaxed mb-6">
               We ground every strategy in data. We analyze local consumer patterns, competitor landscape, and search intent to identify high-value opportunities before deployment.
             </p>
             <ul className="space-y-2 font-mono text-xs text-gray-500">
               <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF6600]"></div> Data Analysis</li>
               <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF6600]"></div> Customer Profiling</li>
             </ul>
          </div>

          {/* Card 2 */}
          <div 
            className={`bg-[#111] border border-white/5 p-8 hover:border-[#FF6600] transition-colors group relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
          >
             <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-[10px] font-mono text-[#FF6600] animate-pulse">ACTIVE</div>
             </div>
             <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-[#FF6600] transition-colors">
                <Cpu className="w-6 h-6 text-white" />
             </div>
             <h3 className="text-2xl font-bold uppercase mb-4">02. Precision Execution</h3>
             <p className="text-gray-400 text-sm leading-relaxed mb-6">
               High-efficiency media buying. We deploy targeted campaigns across Meta, Google, and TikTok, optimizing budgets in real-time to maximize efficiency and reach.
             </p>
             <ul className="space-y-2 font-mono text-xs text-gray-500">
               <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF6600]"></div> Multi-Channel Ops</li>
               <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF6600]"></div> A/B Testing</li>
             </ul>
          </div>

          {/* Card 3 */}
          <div 
            className={`bg-[#111] border border-white/5 p-8 hover:border-[#FF6600] transition-colors group ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
          >
             <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-[#FF6600] transition-colors">
                <BarChart3 className="w-6 h-6 text-white" />
             </div>
             <h3 className="text-2xl font-bold uppercase mb-4">03. Retention & Scale</h3>
             <p className="text-gray-400 text-sm leading-relaxed mb-6">
               Acquisition is just the start. We build automated CRM and communication flows that transform one-time purchasers into long-term, loyal partners.
             </p>
             <ul className="space-y-2 font-mono text-xs text-gray-500">
               <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF6600]"></div> CRM Integration</li>
               <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF6600]"></div> LTV Optimization</li>
             </ul>
          </div>
        </div>
      </div>
    </section>
  );
};