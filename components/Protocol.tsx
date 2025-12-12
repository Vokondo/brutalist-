import React from 'react';
import { ServiceCard } from './ServiceCard';
import { Layers, Check, ArrowRight, Database, Cpu, Activity, ShieldCheck, HelpCircle } from 'lucide-react';

export const Protocol: React.FC = () => (
  <section className="bg-[#050505] text-white min-h-screen pt-32 pb-24">
    {/* 1. Hero */}
    <div className="max-w-[1400px] mx-auto px-6 mb-24 md:mb-32">
      <div className="flex items-center gap-3 mb-6">
          <Layers size={16} className="text-[#FF6600]" />
          <span className="font-mono text-xs text-[#FF6600] uppercase tracking-widest">
            System Capabilities // 02
          </span>
      </div>
      <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter max-w-5xl leading-[0.9]">
        Operational <br/> Protocols
      </h2>
      <p className="mt-8 text-base sm:text-xl text-gray-400 max-w-2xl font-light">
        Our service stack is a cohesive ecosystem designed to extract value from the market. We do not sell "services"; we deploy capabilities.
      </p>
    </div>

    {/* 2. Service Cards (Existing) */}
    <div className="border-b border-white/20 mb-32">
      <ServiceCard 
        number="// 01"
        title="Search Architecture"
        desc="SEO is not about keywords; it is about owning real estate in the consumer's mind. We engineer site structures and content hierarchies that dominate search intent for high-value transactional queries."
        tags={['Intent Mapping', 'Technical SEO', 'SERP Dominance']}
      />
      <ServiceCard 
        number="// 02"
        title="Programmatic Advertising"
        desc="We utilize algorithmic bidding strategies across Meta, TikTok, and Google. Our campaigns are self-correcting systems that reallocate budget to the highest-yielding creatives in real-time."
        tags={['Dynamic Creative', 'Pixel Logic', 'ROAS Optimization']}
      />
      <ServiceCard 
        number="// 03"
        title="Conversion Engineering"
        desc="Traffic without conversion is waste. We build high-velocity landing pages and sales funnels designed to minimize friction and maximize user throughput to the checkout or lead form."
        tags={['Behavioral UX', 'Load Speed', 'Funnel Architecture']}
      />
      <ServiceCard 
        number="// 04"
        title="Market Intelligence"
        desc="We provide partners with executive-level dashboards. No fluff metrics—just real-time data on Customer Acquisition Cost (CAC), Lifetime Value (LTV), and market penetration rates."
        tags={['Data Visualization', 'Competitor Recon', 'Growth Modeling']}
      />
    </div>

    {/* NEW SECTION: System Architecture */}
    <div className="max-w-[1400px] mx-auto px-6 mb-40">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 border-b border-white/10 pb-8 gap-6">
            <div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">The Execution Loop</h3>
                <p className="font-mono text-sm text-[#FF6600]">/// CONTINUOUS IMPROVEMENT CYCLE</p>
            </div>
            <div className="block text-left md:text-right">
                <p className="text-gray-500 font-mono text-xs">SYSTEM REFRESH RATE</p>
                <p className="text-xl md:text-2xl font-bold">24 HOURS</p>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-[#FF6600]/50 via-[#FF6600] to-[#FF6600]/50 z-0 opacity-20"></div>

            <div className="bg-[#0a0a0a] border border-white/10 p-8 md:p-10 relative z-10 group hover:border-[#FF6600] transition-colors">
                <div className="w-16 h-16 bg-black border border-white/20 rounded-full flex items-center justify-center mb-8 group-hover:border-[#FF6600] group-hover:text-[#FF6600] transition-colors shadow-lg">
                    <Database size={28} />
                </div>
                <h4 className="text-xl md:text-2xl font-bold uppercase mb-4">01. Data Ingestion</h4>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                    We aggregate signals from pixel events, CRM data, and offline sales data to build a comprehensive view of the customer journey.
                </p>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 p-8 md:p-10 relative z-10 group hover:border-[#FF6600] transition-colors">
                <div className="w-16 h-16 bg-black border border-white/20 rounded-full flex items-center justify-center mb-8 group-hover:border-[#FF6600] group-hover:text-[#FF6600] transition-colors shadow-lg">
                    <Cpu size={28} />
                </div>
                <h4 className="text-xl md:text-2xl font-bold uppercase mb-4">02. Algorithmic Deployment</h4>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                    High-velocity testing of creative assets and audiences. Losing variables are cut automatically; winners are scaled immediately.
                </p>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 p-8 md:p-10 relative z-10 group hover:border-[#FF6600] transition-colors">
                <div className="w-16 h-16 bg-black border border-white/20 rounded-full flex items-center justify-center mb-8 group-hover:border-[#FF6600] group-hover:text-[#FF6600] transition-colors shadow-lg">
                    <Activity size={28} />
                </div>
                <h4 className="text-xl md:text-2xl font-bold uppercase mb-4">03. Revenue Optimization</h4>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                    We shift focus from "Leads" to "Revenue". Optimization targets are adjusted based on actual realized sales, not just clicks.
                </p>
            </div>
        </div>
    </div>

    {/* NEW SECTION: Pricing / Investment Models */}
    <div className="bg-[#0a0a0a] border-y border-white/10 py-24 md:py-32 mb-32 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#FF6600]/5 blur-[120px] pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
            <div className="text-center mb-20 md:mb-24">
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">Resource Allocation</h3>
                <p className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto font-light">Standardized monthly retainers designed for speed and transparency. All figures in Ghana Cedis (GHS).</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 items-start">
                
                {/* Tier 1 */}
                <div className="border border-white/10 bg-black p-8 md:p-10 hover:border-white/30 transition-colors">
                    <div className="flex justify-between items-start mb-6">
                        <h4 className="text-xl md:text-2xl font-bold uppercase">Base Protocol</h4>
                        <div className="px-3 py-1 bg-white/10 text-xs font-mono rounded">STARTUP</div>
                    </div>
                    <div className="flex items-baseline gap-2 mb-8">
                        <span className="text-base text-gray-500">GHS</span>
                        <span className="text-4xl md:text-5xl font-black text-white">25,000</span>
                        <span className="text-xs text-gray-500">/mo</span>
                    </div>
                    <p className="text-sm md:text-base text-gray-400 mb-8 border-b border-white/10 pb-8 min-h-[80px]">
                        Entry-level structure for brands establishing their digital footprint.
                    </p>
                    <ul className="space-y-4 mb-10">
                        <li className="flex gap-4 text-sm md:text-base text-gray-300"><Check size={20} className="text-[#FF6600] shrink-0" /> 2 Ad Platforms (Meta + IG)</li>
                        <li className="flex gap-4 text-sm md:text-base text-gray-300"><Check size={20} className="text-[#FF6600] shrink-0" /> Weekly Performance Report</li>
                        <li className="flex gap-4 text-sm md:text-base text-gray-300"><Check size={20} className="text-[#FF6600] shrink-0" /> Basic Creative (4 Assets/mo)</li>
                        <li className="flex gap-4 text-sm md:text-base text-gray-300"><Check size={20} className="text-[#FF6600] shrink-0" /> Community Management</li>
                    </ul>
                    <button className="w-full py-5 border border-white/20 hover:bg-white hover:text-black transition-colors font-bold uppercase text-sm tracking-widest">
                        Initialize
                    </button>
                </div>

                {/* Tier 2 - Highlighted */}
                <div className="border border-[#FF6600] bg-[#FF6600]/5 p-8 md:p-10 relative transform lg:-translate-y-4 shadow-2xl shadow-[#FF6600]/10">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF6600] text-black text-xs font-bold px-4 py-2 uppercase tracking-widest whitespace-nowrap">
                        Recommended
                    </div>
                    <div className="flex justify-between items-start mb-6">
                        <h4 className="text-xl md:text-2xl font-bold uppercase text-[#FF6600]">Growth Protocol</h4>
                        <div className="px-3 py-1 bg-[#FF6600]/20 text-[#FF6600] text-xs font-mono rounded">SCALE</div>
                    </div>
                    <div className="flex items-baseline gap-2 mb-8">
                        <span className="text-base text-[#FF6600]/50">GHS</span>
                        <span className="text-5xl md:text-6xl font-black text-white">55,000</span>
                        <span className="text-xs text-[#FF6600]/50">/mo</span>
                    </div>
                    <p className="text-sm md:text-base text-gray-300 mb-8 border-b border-[#FF6600]/20 pb-8 min-h-[80px]">
                        Full-spectrum dominance. High frequency creative testing and multi-channel orchestration.
                    </p>
                    <ul className="space-y-4 mb-10">
                        <li className="flex gap-4 text-sm md:text-base text-white"><Check size={20} className="text-[#FF6600] shrink-0" /> Multi-Channel (Meta, TikTok, Google)</li>
                        <li className="flex gap-4 text-sm md:text-base text-white"><Check size={20} className="text-[#FF6600] shrink-0" /> Daily Optimization Log</li>
                        <li className="flex gap-4 text-sm md:text-base text-white"><Check size={20} className="text-[#FF6600] shrink-0" /> Advanced Creative (12 Assets/mo)</li>
                        <li className="flex gap-4 text-sm md:text-base text-white"><Check size={20} className="text-[#FF6600] shrink-0" /> Conversion Rate Optimization (CRO)</li>
                        <li className="flex gap-4 text-sm md:text-base text-white"><Check size={20} className="text-[#FF6600] shrink-0" /> 24/7 Slack Access</li>
                    </ul>
                    <button className="w-full py-5 bg-[#FF6600] text-white hover:bg-white hover:text-black transition-colors font-bold uppercase text-sm tracking-widest flex items-center justify-center gap-2 group">
                        Start Engine <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                {/* Tier 3 */}
                <div className="border border-white/10 bg-black p-8 md:p-10 hover:border-white/30 transition-colors">
                    <div className="flex justify-between items-start mb-6">
                        <h4 className="text-xl md:text-2xl font-bold uppercase">Apex Protocol</h4>
                        <div className="px-3 py-1 bg-white/10 text-xs font-mono rounded">ENTERPRISE</div>
                    </div>
                    <div className="flex items-baseline gap-2 mb-8">
                        <span className="text-base text-gray-500">GHS</span>
                        <span className="text-4xl md:text-5xl font-black text-white">95,000</span>
                        <span className="text-xs text-gray-500">/mo+</span>
                    </div>
                    <p className="text-sm md:text-base text-gray-400 mb-8 border-b border-white/10 pb-8 min-h-[80px]">
                        For organizations requiring bespoke integration, custom dashboards, and regional expansion.
                    </p>
                    <ul className="space-y-4 mb-10">
                        <li className="flex gap-4 text-sm md:text-base text-gray-300"><Check size={20} className="text-[#FF6600] shrink-0" /> Full Stack Management</li>
                        <li className="flex gap-4 text-sm md:text-base text-gray-300"><Check size={20} className="text-[#FF6600] shrink-0" /> Dedicated Growth Team (3 Pax)</li>
                        <li className="flex gap-4 text-sm md:text-base text-gray-300"><Check size={20} className="text-[#FF6600] shrink-0" /> Unlimited Creative Iterations</li>
                        <li className="flex gap-4 text-sm md:text-base text-gray-300"><Check size={20} className="text-[#FF6600] shrink-0" /> Custom Looker Studio Dashboards</li>
                    </ul>
                    <button className="w-full py-5 border border-white/20 hover:bg-white hover:text-black transition-colors font-bold uppercase text-sm tracking-widest">
                        Contact Sales
                    </button>
                </div>
            </div>
            
            <p className="text-center font-mono text-xs text-gray-600 mt-16 uppercase tracking-wider">
                * All prices exclude VAT and NHIL. Minimum contract duration: 3 Months.
            </p>
        </div>
    </div>

    {/* NEW SECTION: Technical Specs / FAQ */}
    <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center gap-6 mb-16">
            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Technical Specifications</h3>
            <div className="h-px bg-white/10 flex-1"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start p-6 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 rounded-lg">
                <ShieldCheck size={32} className="text-[#FF6600] mt-1 shrink-0" />
                <div>
                    <h4 className="font-bold text-xl md:text-2xl uppercase mb-3">Data Sovereignty</h4>
                    <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                        All client data is isolated and encrypted. We do not share audience segments between competing partners within the same vertical.
                    </p>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start p-6 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 rounded-lg">
                <HelpCircle size={32} className="text-[#FF6600] mt-1 shrink-0" />
                <div>
                    <h4 className="font-bold text-xl md:text-2xl uppercase mb-3">Platform Coverage</h4>
                    <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                        We actively manage: Meta (Facebook/Instagram), Google Search & Display, YouTube, TikTok, LinkedIn, and Twitter (X).
                    </p>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start p-6 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 rounded-lg">
                <Activity size={32} className="text-[#FF6600] mt-1 shrink-0" />
                <div>
                    <h4 className="font-bold text-xl md:text-2xl uppercase mb-3">Reporting Cadence</h4>
                    <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                        Live dashboards are always accessible. Formal strategy reviews occur weekly (Growth/Apex) or bi-weekly (Base).
                    </p>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start p-6 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 rounded-lg">
                <Database size={32} className="text-[#FF6600] mt-1 shrink-0" />
                <div>
                    <h4 className="font-bold text-xl md:text-2xl uppercase mb-3">Tech Stack Requirements</h4>
                    <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                        We require GTM (Google Tag Manager) access. We may recommend migrating to Shopify or WordPress if legacy systems hinder conversion.
                    </p>
                </div>
            </div>
        </div>
    </div>

  </section>
);