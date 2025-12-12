import React from 'react';
import { TrendingUp, Database, Globe, MapPin, Crosshair, Briefcase } from 'lucide-react';

const SectorCard = ({ icon: Icon, title, desc, image }: { icon: any, title: string, desc: string, image: string }) => (
  <div className="relative border border-white/10 bg-[#111] h-full group overflow-hidden transition-all duration-500 hover:border-[#FF6600]/50 min-h-[400px]">
    {/* Background Image - Revealed on Hover */}
    <div 
      className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-700 scale-105 group-hover:scale-100"
      style={{ backgroundImage: `url(${image})` }}
    />
    
    {/* Content */}
    <div className="relative z-10 p-8 md:p-10 flex flex-col justify-between h-full bg-gradient-to-b from-[#111]/90 to-[#111]/90 group-hover:from-transparent group-hover:to-transparent transition-all duration-500">
      <div>
        <div className="flex justify-between items-start mb-6 md:mb-8">
          <div className="p-3 bg-white/5 border border-white/10 rounded-sm text-[#FF6600] group-hover:bg-[#FF6600] group-hover:text-white transition-colors">
            <Icon className="w-6 h-6" />
          </div>
          <div className="w-2 h-2 bg-white/20 rounded-full group-hover:bg-[#FF6600] animate-pulse"></div>
        </div>
        <h3 className="text-2xl sm:text-3xl font-black uppercase mb-4 md:mb-6 leading-none group-hover:text-white transition-colors drop-shadow-lg">{title}</h3>
        <p className="text-gray-400 leading-relaxed text-sm md:text-base group-hover:text-white/90 font-medium transition-colors">{desc}</p>
      </div>
      <div className="mt-8 pt-8 border-t border-white/10 group-hover:border-white/20">
        <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500 group-hover:text-white flex items-center gap-2">
          Initialize Protocol <span className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">→</span>
        </span>
      </div>
    </div>
  </div>
);

export const SectorOps: React.FC = () => (
  <section className="bg-[#050505] text-white min-h-screen pt-32 pb-24">
     <div className="max-w-[1400px] mx-auto px-6 mb-20 md:mb-32">
      <div className="flex items-center gap-3 mb-6">
          <Briefcase size={16} className="text-[#FF6600]" />
          <span className="font-mono text-xs text-[#FF6600] uppercase tracking-widest">
            Deployment Zones // 03
          </span>
      </div>
      <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter max-w-4xl leading-[0.9]">
        Industrial <br/> Verticals
      </h2>
      <p className="mt-8 text-base sm:text-xl text-gray-400 max-w-2xl font-light">
        Our methodologies are sector-agnostic but result-specific. We deploy specialized frameworks for high-stakes industries.
      </p>
    </div>

    <div className="max-w-[1400px] mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SectorCard 
          icon={TrendingUp}
          title="Fintech & Banking"
          desc="User Acquisition at scale. We lower CAC for mobile money & investment apps while engineering retention loops."
          image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
        />
        <SectorCard 
          icon={MapPin}
          title="Real Estate"
          desc="Asset Liquidity. We engineer demand for high-value developments, connecting developers directly with capital."
          image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
        />
        <SectorCard 
          icon={Globe}
          title="D2C Commerce"
          desc="Supply Chain Integrated Marketing. We scale order volume for retail brands while syncing ad spend with inventory."
          image="https://images.unsplash.com/photo-1566576912906-259346610666?auto=format&fit=crop&q=80&w=800"
        />
        <SectorCard 
          icon={Crosshair}
          title="Hospitality"
          desc="Capacity Management. We drive occupancy and reservations dynamically, filling gaps in seasonal demand."
          image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800"
        />
        <SectorCard 
          icon={Database}
          title="B2B Enterprise"
          desc="Pipeline Architecture. We utilize automated outreach systems to fill sales pipelines with decision-ready leads."
          image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
        />
         <div className="border border-[#FF6600] bg-[#FF6600]/5 p-8 md:p-10 flex flex-col justify-center items-center text-center relative overflow-hidden group hover:bg-[#FF6600]/10 transition-colors min-h-[400px]">
            <div className="absolute inset-0 border border-[#FF6600] opacity-50 scale-95 group-hover:scale-100 transition-transform duration-500"></div>
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,102,0,0.1)_50%,transparent_75%)] bg-[length:250%_250%] hover:animate-shimmer pointer-events-none"></div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase mb-4 text-white relative z-10">Unlisted Sector?</h3>
            <p className="text-gray-400 mb-8 text-sm md:text-base relative z-10">Our protocol adapts to any environment requiring growth.</p>
            <button className="bg-[#FF6600] text-white px-8 py-3 font-bold uppercase hover:bg-white hover:text-black transition-colors text-xs tracking-widest relative z-10">
              Request Feasibility Study
            </button>
        </div>
      </div>
    </div>
  </section>
);