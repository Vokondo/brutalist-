import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface HeroProps {
  navigateTo: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ navigateTo }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#050505] text-white flex flex-col justify-center pt-32 pb-12 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Scanline Effect */}
      <div className="absolute inset-x-0 h-32 bg-gradient-to-b from-transparent via-[#FF6600]/5 to-transparent animate-scan pointer-events-none z-0" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10 w-full flex flex-col h-full justify-center">
        <div className={`flex flex-col md:flex-row items-start md:items-end gap-6 mb-8 transition-all duration-1000 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF6600]/10 border border-[#FF6600]/20 rounded-full text-[#FF6600] font-mono text-xs backdrop-blur-sm">
            <span className="w-2 h-2 bg-[#FF6600] rounded-full animate-ping" />
            SYSTEM: ONLINE // ACCRA_NODE
          </div>
        </div>

        <h1 className="text-6xl sm:text-7xl md:text-9xl font-black tracking-tighter leading-[0.9] mb-12">
          <span className={`block transition-all duration-1000 delay-100 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            ENGINEERING
          </span>
          <span className={`block text-[#FF6600] transition-all duration-1000 delay-200 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            SCALE.
          </span>
        </h1>

        <div className={`grid md:grid-cols-2 gap-12 border-t border-white/20 pt-12 transition-all duration-1000 delay-500 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <p className="text-lg md:text-2xl text-gray-400 max-w-lg leading-relaxed">
            We transform market data into measurable growth. Trendzeta bridges the gap between raw consumer behavior and sustainable revenue for Ghana's most ambitious brands.
          </p>
          
          <div className="flex flex-col gap-6 items-start">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full">
              <button 
                onClick={() => navigateTo('start-engine')}
                className="bg-[#FF6600] text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center gap-2 group w-full sm:w-auto justify-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <span className="relative z-10 flex items-center gap-2">
                  Initialize Growth <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </button>
              <div className="font-mono text-xs text-gray-500 hidden sm:block animate-pulse-slow">
                SCROLL FOR INTEL <br /> ↓
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Data Point */}
      <div className={`absolute bottom-10 right-6 hidden xl:block transition-all duration-1000 delay-700 transform ${mounted ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
        <div className="bg-[#111]/80 border border-white/10 p-4 w-64 font-mono text-xs backdrop-blur-md">
          <div className="flex justify-between text-gray-500 mb-2">
            <span>LIVE TRACKING</span>
            <span className="text-[#FF6600] animate-pulse">● REC</span>
          </div>
          <div className="space-y-1 text-white">
            <div className="flex justify-between"><span>ACCRA:</span> <span className="text-[#FF6600]">+12.4%</span></div>
            <div className="flex justify-between"><span>KUMASI:</span> <span>+08.2%</span></div>
            <div className="flex justify-between"><span>TAKORADI:</span> <span>+05.1%</span></div>
          </div>
        </div>
      </div>
    </section>
  );
};