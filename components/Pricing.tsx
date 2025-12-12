import React, { useState } from 'react';
import { Check, ArrowRight, Wallet, ShieldCheck, Zap, Terminal, Activity, AlertCircle } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('quarterly');

  const calculatePrice = (basePrice: number) => {
    return billingCycle === 'quarterly' ? basePrice : Math.round(basePrice * 1.1);
  };

  return (
    <section className="bg-[#050505] text-white min-h-screen pt-32 pb-24 relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
            
            {/* Header / Control Panel */}
            <div className="flex flex-col lg:flex-row justify-between items-end mb-16 md:mb-20 border-b border-white/20 pb-12">
                <div className="max-w-3xl">
                    <div className="flex items-center gap-3 mb-6">
                        <Wallet size={16} className="text-[#FF6600]" />
                        <span className="font-mono text-xs text-[#FF6600] uppercase tracking-widest">
                            Financial Ops // V.3.0
                        </span>
                    </div>
                    <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
                        Capital <br/> Allocation
                    </h2>
                    <p className="text-base sm:text-xl text-gray-400 font-light max-w-xl">
                        Investment models calibrated for high-velocity growth. Select your operational cadence below.
                    </p>
                </div>

                {/* Billing Toggle */}
                <div className="bg-[#0a0a0a] border border-white/20 p-2 flex items-center gap-2 rounded-sm mt-8 lg:mt-0 w-full lg:w-auto overflow-x-auto">
                    <button 
                        onClick={() => setBillingCycle('monthly')}
                        className={`flex-1 lg:flex-none px-6 py-3 font-mono text-xs uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${billingCycle === 'monthly' ? 'bg-[#FF6600] text-black font-bold' : 'text-gray-500 hover:text-white'}`}
                    >
                        Monthly (Flex)
                    </button>
                    <button 
                        onClick={() => setBillingCycle('quarterly')}
                        className={`flex-1 lg:flex-none px-6 py-3 font-mono text-xs uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${billingCycle === 'quarterly' ? 'bg-white text-black font-bold' : 'text-gray-500 hover:text-white'}`}
                    >
                        Quarterly (Save 10%)
                    </button>
                </div>
            </div>

            {/* Pricing Matrix */}
            <div className="grid lg:grid-cols-3 gap-8 mb-32">
                
                {/* TIER 01: BASE */}
                <div className="group border border-white/10 bg-[#0a0a0a] hover:border-white/30 transition-all duration-300 flex flex-col">
                    <div className="p-8 border-b border-white/10 bg-white/5">
                        <div className="flex justify-between items-start mb-4">
                             <div className="font-mono text-xs text-gray-500 uppercase tracking-widest">Protocol_01</div>
                             <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-2">Base Protocol</h3>
                        <p className="text-sm text-gray-400 font-mono">For startups establishing initial velocity.</p>
                    </div>
                    
                    <div className="p-8 border-b border-white/10">
                         <div className="flex items-baseline gap-2">
                            <span className="text-sm text-gray-500 font-mono">GHS</span>
                            <span className="text-4xl sm:text-6xl font-black tracking-tighter text-white">
                                {calculatePrice(25000).toLocaleString()}
                            </span>
                         </div>
                         <div className="mt-2 text-xs font-mono text-gray-500 uppercase">
                             Billed {billingCycle}
                         </div>
                    </div>

                    <div className="p-8 flex-grow">
                        <ul className="space-y-4">
                            {[
                                "2 Ad Platforms (Meta + IG)",
                                "Weekly Performance Logs",
                                "Basic Creative (4 Assets)",
                                "Community Monitoring",
                                "Email Automation (Lvl 1)"
                            ].map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-gray-300 group-hover:text-white transition-colors">
                                    <Check size={16} className="text-gray-600 mt-0.5 shrink-0 group-hover:text-[#FF6600]" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button className="m-8 py-4 border border-white/20 hover:bg-white hover:text-black hover:border-white transition-all font-bold uppercase text-xs tracking-widest">
                        Initialize Base
                    </button>
                </div>

                {/* TIER 02: GROWTH (RECOMMENDED) */}
                <div className="group border border-[#FF6600] bg-[#FF6600]/5 hover:bg-[#FF6600]/10 transition-all duration-300 flex flex-col relative transform lg:-translate-y-6 shadow-[0_0_50px_-12px_rgba(255,102,0,0.2)]">
                    <div className="absolute top-0 inset-x-0 h-1 bg-[#FF6600] animate-pulse"></div>
                    
                    <div className="p-8 border-b border-[#FF6600]/20 bg-[#FF6600]/10">
                        <div className="flex justify-between items-start mb-4">
                             <div className="font-mono text-xs text-[#FF6600] uppercase tracking-widest font-bold">Protocol_02 // ACTIVE</div>
                             <div className="flex items-center gap-2">
                                <span className="text-[10px] bg-[#FF6600] text-black font-bold px-2 py-0.5 uppercase">Recommended</span>
                                <div className="w-2 h-2 bg-[#FF6600] rounded-full animate-pulse"></div>
                             </div>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-2">Growth Protocol</h3>
                        <p className="text-sm text-[#FF6600]/80 font-mono">High-frequency scaling engine.</p>
                    </div>
                    
                    <div className="p-8 border-b border-[#FF6600]/20">
                         <div className="flex items-baseline gap-2">
                            <span className="text-sm text-[#FF6600]/50 font-mono">GHS</span>
                            <span className="text-4xl sm:text-6xl font-black tracking-tighter text-white">
                                {calculatePrice(55000).toLocaleString()}
                            </span>
                         </div>
                         <div className="mt-2 text-xs font-mono text-[#FF6600]/60 uppercase">
                             Billed {billingCycle}
                         </div>
                    </div>

                    <div className="p-8 flex-grow">
                        <ul className="space-y-4">
                            {[
                                "Multi-Channel (Meta, TikTok, Google)",
                                "Daily Optimization Logs",
                                "Advanced Creative (12 Assets)",
                                "Conversion Rate Optimization",
                                "24/7 Slack Access",
                                "Competitor Reconnaissance"
                            ].map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-white font-medium">
                                    <Check size={16} className="text-[#FF6600] mt-0.5 shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button className="m-8 py-4 bg-[#FF6600] text-white hover:bg-white hover:text-black transition-all font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2">
                        Start Engine <ArrowRight size={14} />
                    </button>
                </div>

                {/* TIER 03: APEX */}
                <div className="group border border-white/10 bg-[#0a0a0a] hover:border-white/30 transition-all duration-300 flex flex-col">
                    <div className="p-8 border-b border-white/10 bg-white/5">
                        <div className="flex justify-between items-start mb-4">
                             <div className="font-mono text-xs text-gray-500 uppercase tracking-widest">Protocol_03</div>
                             <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-2">Apex Protocol</h3>
                        <p className="text-sm text-gray-400 font-mono">Enterprise-grade domination.</p>
                    </div>
                    
                    <div className="p-8 border-b border-white/10">
                         <div className="flex items-baseline gap-2">
                            <span className="text-sm text-gray-500 font-mono">GHS</span>
                            <span className="text-4xl sm:text-6xl font-black tracking-tighter text-white">
                                {calculatePrice(95000).toLocaleString()}
                            </span>
                            <span className="text-2xl font-black text-white">+</span>
                         </div>
                         <div className="mt-2 text-xs font-mono text-gray-500 uppercase">
                             Billed {billingCycle}
                         </div>
                    </div>

                    <div className="p-8 flex-grow">
                        <ul className="space-y-4">
                            {[
                                "Full Stack Management",
                                "Dedicated Growth Team (3 Pax)",
                                "Unlimited Creative Iterations",
                                "Custom Looker Studio Dashboards",
                                "Fractional CMO Service",
                                "Regional Expansion Ops"
                            ].map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-gray-300 group-hover:text-white transition-colors">
                                    <Check size={16} className="text-gray-600 mt-0.5 shrink-0 group-hover:text-[#FF6600]" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button className="m-8 py-4 border border-white/20 hover:bg-white hover:text-black hover:border-white transition-all font-bold uppercase text-xs tracking-widest">
                        Contact Sales
                    </button>
                </div>
            </div>

            {/* Bottom Specs / Disclaimer */}
            <div className="grid md:grid-cols-2 gap-12 border-t border-white/20 pt-16">
                 <div>
                    <h4 className="flex items-center gap-2 font-bold uppercase mb-6 text-lg sm:text-xl">
                        <AlertCircle className="text-[#FF6600]" size={20} />
                        Capital Requirements
                    </h4>
                    <div className="space-y-4 text-sm text-gray-400 leading-relaxed font-light">
                        <p>
                            <strong className="text-white">Media Budget:</strong> The pricing above covers Management Fees only. Ad spend is paid directly to platforms (Meta/Google). We require a minimum ad spend parity (1:1 with management fee) to ensure data statistical significance.
                        </p>
                        <p>
                            <strong className="text-white">Contract Velocity:</strong> Minimum engagement is 3 months. This allows for the "Learning Phase" algorithms to stabilize and ROI to compound.
                        </p>
                    </div>
                 </div>

                 <div className="bg-[#111] border border-white/10 p-8 font-mono text-xs text-gray-500">
                    <div className="flex justify-between border-b border-white/10 pb-2 mb-2">
                        <span>ACCEPTED_CURRENCIES</span>
                        <span className="text-white">GHS, USD, USDC</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2 mb-2">
                        <span>PAYMENT_NET</span>
                        <span className="text-white">NET 15</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2 mb-2">
                        <span>TAX_STATUS</span>
                        <span className="text-white">EXCL. VAT/NHIL</span>
                    </div>
                    <div className="flex justify-between pt-2">
                        <span>SECURITY</span>
                        <span className="text-[#FF6600]">ENCRYPTED // ESCROW AVAILABLE</span>
                    </div>
                 </div>
            </div>

        </div>
    </section>
  );
};