import React from 'react';

export const Contact: React.FC = () => (
  <section id="contact" className="bg-[#050505] text-white py-40 border-t border-white/10 relative overflow-hidden">
    {/* Decorative background map-like lines */}
    <div className="absolute inset-0 opacity-10 pointer-events-none">
       <svg width="100%" height="100%">
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
       </svg>
    </div>

    <div className="max-w-5xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
      <div className="inline-block px-4 py-1 border border-white/20 rounded-full mb-8 backdrop-blur-md">
         <span className="font-mono text-xs text-[#FF6600] uppercase tracking-widest">System Status: Ready for Deployment</span>
      </div>
      
      <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
        Initialize <br/>
        <span className="text-transparent stroke-text hover:text-white transition-colors duration-700">Partnership.</span>
      </h2>
      
      <p className="text-xl text-gray-400 mb-16 max-w-xl mx-auto font-light leading-relaxed">
        We are selective with our partners. If you are ready to engineer sustainable market leadership, begin the sequence below.
      </p>

      <form className="w-full max-w-lg flex flex-col gap-4">
         <div className="bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-lg flex flex-col md:flex-row gap-2">
            <input 
               type="email" 
               placeholder="ENTER CORPORATE EMAIL" 
               className="bg-transparent text-white px-6 py-4 outline-none w-full font-mono text-sm placeholder:text-gray-600 text-center md:text-left focus:placeholder:text-white/50 transition-all"
            />
            <button className="bg-[#FF6600] text-white px-8 py-4 rounded-md font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all whitespace-nowrap text-xs md:text-sm">
               Initiate
            </button>
         </div>
         <p className="font-mono text-[10px] text-gray-600 uppercase tracking-widest text-center">
            Secure Encrypted Connection // 256-bit
         </p>
      </form>
    </div>
  </section>
);