import React, { useState } from 'react';
import { Terminal, Send, CheckCircle2, AlertCircle, Shield, ChevronRight } from 'lucide-react';

export const StartEngine: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    sector: '',
    budget: '',
    objectives: [] as string[]
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  const toggleObjective = (obj: string) => {
    setFormState(prev => ({
      ...prev,
      objectives: prev.objectives.includes(obj) 
        ? prev.objectives.filter(o => o !== obj)
        : [...prev.objectives, obj]
    }));
  };

  const objectivesList = [
    "User Acquisition", "Market Expansion", "Brand Re-positioning", 
    "Lead Generation", "Revenue Optimization", "Product Launch"
  ];

  if (isSuccess) {
    return (
      <section className="bg-[#050505] text-white min-h-screen pt-40 pb-24 flex items-center justify-center relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none"></div>
        
        <div className="max-w-2xl w-full mx-6 p-8 md:p-12 border border-[#FF6600] bg-[#111] relative z-10 text-center">
           <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#FF6600]/20 text-[#FF6600] mb-8">
              <CheckCircle2 size={32} className="md:w-10 md:h-10" />
           </div>
           <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter mb-4">Transmission Received</h2>
           <p className="font-mono text-sm md:text-base text-gray-400 mb-8">
              DATA PACKET SECURED. <br/>
              OUR ANALYSTS WILL INITIATE THE FEASIBILITY STUDY WITHIN 24 HOURS.
           </p>
           <div className="p-4 bg-black border border-white/10 font-mono text-xs text-left text-gray-500">
              <p>> ENCRYPTING CONNECTION...</p>
              <p>> TERMINATING SESSION...</p>
              <p>> STANDBY FOR CONTACT.</p>
           </div>
           <button 
             onClick={() => window.location.reload()}
             className="mt-8 text-xs md:text-sm font-bold uppercase tracking-widest text-[#FF6600] hover:text-white transition-colors"
           >
             Return to Base
           </button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#050505] text-white min-h-screen pt-32 pb-24 relative">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Column: Context */}
          <div className="lg:w-1/3">
             <div className="sticky top-32">
                <div className="flex items-center gap-3 mb-8">
                   <Terminal size={20} className="text-[#FF6600]" />
                   <span className="font-mono text-xs text-[#FF6600] uppercase tracking-widest">
                      System Initialization
                   </span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
                   Begin <br/> Audit.
                </h1>
                <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8">
                   Complete the secure downlink form below. We utilize this data to construct a preliminary growth model specific to your vertical before our first conversation.
                </p>
                
                <div className="border-l border-[#FF6600] pl-6 py-2 space-y-4">
                   <div className="flex items-start gap-3">
                      <Shield size={16} className="mt-1 text-gray-500" />
                      <div>
                         <h4 className="font-bold text-sm uppercase">NDA Protocol</h4>
                         <p className="text-xs text-gray-500 mt-1">All submitted data is strictly confidential and protected by our standard non-disclosure protocols.</p>
                      </div>
                   </div>
                   <div className="flex items-start gap-3">
                      <AlertCircle size={16} className="mt-1 text-gray-500" />
                      <div>
                         <h4 className="font-bold text-sm uppercase">Selection Criteria</h4>
                         <p className="text-xs text-gray-500 mt-1">We currently accept only 4 new partners per quarter to maintain operational quality.</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          {/* Right Column: The Form */}
          <div className="lg:w-2/3">
             <form onSubmit={handleSubmit} className="bg-[#0a0a0a] border border-white/10 p-6 md:p-12 relative">
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#FF6600]"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#FF6600]"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#FF6600]"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#FF6600]"></div>

                <div className="space-y-12">
                   
                   {/* Section 1 */}
                   <div>
                      <h3 className="text-lg md:text-xl font-bold uppercase mb-6 flex items-center gap-2">
                         <span className="bg-white/10 w-6 h-6 flex items-center justify-center text-xs font-mono rounded-sm">01</span>
                         Entity Identification
                      </h3>
                      <div className="grid md:grid-cols-2 gap-6">
                         <div className="group">
                            <label className="block font-mono text-xs text-gray-500 mb-2 group-focus-within:text-[#FF6600]">FULL NAME</label>
                            <input 
                              required
                              type="text" 
                              className="w-full bg-black border border-white/20 p-4 text-white focus:border-[#FF6600] focus:outline-none transition-colors"
                              placeholder="e.g. KWAME MENSAH"
                              value={formState.name}
                              onChange={e => setFormState({...formState, name: e.target.value})}
                            />
                         </div>
                         <div className="group">
                            <label className="block font-mono text-xs text-gray-500 mb-2 group-focus-within:text-[#FF6600]">CORPORATE EMAIL</label>
                            <input 
                              required
                              type="email" 
                              className="w-full bg-black border border-white/20 p-4 text-white focus:border-[#FF6600] focus:outline-none transition-colors"
                              placeholder="NAME@COMPANY.COM"
                              value={formState.email}
                              onChange={e => setFormState({...formState, email: e.target.value})}
                            />
                         </div>
                         <div className="group md:col-span-2">
                            <label className="block font-mono text-xs text-gray-500 mb-2 group-focus-within:text-[#FF6600]">ORGANIZATION / WEBSITE</label>
                            <input 
                              required
                              type="text" 
                              className="w-full bg-black border border-white/20 p-4 text-white focus:border-[#FF6600] focus:outline-none transition-colors"
                              placeholder="WWW.YOURCOMPANY.COM"
                              value={formState.company}
                              onChange={e => setFormState({...formState, company: e.target.value})}
                            />
                         </div>
                      </div>
                   </div>

                   {/* Section 2 */}
                   <div>
                      <h3 className="text-lg md:text-xl font-bold uppercase mb-6 flex items-center gap-2">
                         <span className="bg-white/10 w-6 h-6 flex items-center justify-center text-xs font-mono rounded-sm">02</span>
                         Operational Parameters
                      </h3>
                      <div className="grid md:grid-cols-2 gap-6">
                         <div className="group">
                            <label className="block font-mono text-xs text-gray-500 mb-2 group-focus-within:text-[#FF6600]">INDUSTRY SECTOR</label>
                            <select 
                              className="w-full bg-black border border-white/20 p-4 text-white focus:border-[#FF6600] focus:outline-none transition-colors appearance-none"
                              value={formState.sector}
                              onChange={e => setFormState({...formState, sector: e.target.value})}
                            >
                               <option value="">SELECT SECTOR</option>
                               <option value="fintech">Fintech / Banking</option>
                               <option value="real_estate">Real Estate / Development</option>
                               <option value="ecommerce">E-Commerce / Retail</option>
                               <option value="b2b">B2B Services</option>
                               <option value="other">Other</option>
                            </select>
                         </div>
                         <div className="group">
                            <label className="block font-mono text-xs text-gray-500 mb-2 group-focus-within:text-[#FF6600]">MONTHLY GROWTH BUDGET</label>
                            <select 
                              className="w-full bg-black border border-white/20 p-4 text-white focus:border-[#FF6600] focus:outline-none transition-colors appearance-none"
                              value={formState.budget}
                              onChange={e => setFormState({...formState, budget: e.target.value})}
                            >
                               <option value="">SELECT RANGE</option>
                               <option value="tier1">$2,000 - $5,000</option>
                               <option value="tier2">$5,000 - $10,000</option>
                               <option value="tier3">$10,000 - $25,000</option>
                               <option value="tier4">$25,000+</option>
                            </select>
                         </div>
                      </div>
                   </div>

                   {/* Section 3 */}
                   <div>
                      <h3 className="text-lg md:text-xl font-bold uppercase mb-6 flex items-center gap-2">
                         <span className="bg-white/10 w-6 h-6 flex items-center justify-center text-xs font-mono rounded-sm">03</span>
                         Mission Objectives
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         {objectivesList.map((obj) => (
                           <button
                             key={obj}
                             type="button"
                             onClick={() => toggleObjective(obj)}
                             className={`
                               p-4 border text-left text-sm font-mono uppercase transition-all duration-300 flex items-center justify-between group
                               ${formState.objectives.includes(obj) 
                                 ? 'border-[#FF6600] bg-[#FF6600]/10 text-white' 
                                 : 'border-white/10 bg-black text-gray-500 hover:border-white/30'}
                             `}
                           >
                             {obj}
                             {formState.objectives.includes(obj) && <ChevronRight size={14} className="text-[#FF6600]" />}
                           </button>
                         ))}
                      </div>
                   </div>

                   {/* Submit */}
                   <div className="pt-6 border-t border-white/10">
                      <button 
                        disabled={isSubmitting}
                        className="w-full bg-[#FF6600] text-white py-6 font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
                      >
                         {isSubmitting ? (
                            <span className="animate-pulse">PROCESSING DATA...</span>
                         ) : (
                            <>
                               Transmit Data Packet <Send size={18} />
                            </>
                         )}
                      </button>
                      <p className="text-center font-mono text-[10px] text-gray-600 mt-4">
                         BY TRANSMITTING, YOU AGREE TO OUR DATA PROCESSING PROTOCOLS.
                      </p>
                   </div>

                </div>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};