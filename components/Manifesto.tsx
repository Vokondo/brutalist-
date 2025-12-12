import React from 'react';
import { Target, Zap, Crosshair, ShieldAlert, Quote, Terminal, X, Check, Activity, Cpu, Rocket } from 'lucide-react';

interface ManifestoProps {
  navigateTo: (page: string) => void;
}

export const Manifesto: React.FC<ManifestoProps> = ({ navigateTo }) => (
  <section className="bg-[#050505] text-white min-h-screen pt-32 pb-24 relative overflow-hidden">
     {/* Background decorative elements - Solid Grid Only */}
     <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none"></div>

    <div className="max-w-[1400px] mx-auto px-6 mb-24 relative z-10">
      {/* Header */}
      <div className="border-b border-[#333] pb-12 mb-20">
        <div className="flex items-center gap-3 mb-6">
            <span className="w-3 h-3 bg-[#FF6600]"></span>
            <span className="font-mono text-xs text-[#FF6600] uppercase tracking-widest">
              Internal Doctrine // V.2.0
            </span>
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
          The Source <br/>
          <span className="text-transparent stroke-text">Code.</span>
        </h1>
        <div className="max-w-2xl">
             <p className="text-base sm:text-xl md:text-2xl text-white font-light leading-relaxed">
                We are not an agency. We are a growth engine. 
                Trendzeta was engineered to replace the inefficiency of traditional marketing with the precision of data science.
             </p>
        </div>
      </div>

      {/* CEO Comment Section */}
      <div className="mb-32 relative">
         <div className="absolute -left-6 sm:-left-0 top-0 bottom-0 w-1 bg-[#FF6600]"></div>
         <div className="pl-6 md:pl-16 py-4">
            <div className="flex items-center gap-4 mb-8 opacity-50">
                <Quote size={32} className="rotate-180 md:w-12 md:h-12" />
            </div>
            <blockquote className="text-xl sm:text-2xl md:text-4xl font-bold uppercase leading-tight tracking-tight mb-12 max-w-5xl">
               "The market doesn't care about your story until your story moves the market. We don't sell creativity; we sell commercial dominance. If it doesn't print revenue, delete it."
            </blockquote>
            
            <div className="flex items-center gap-6">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#222] overflow-hidden grayscale border border-[#333]">
                   <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center">
                      <span className="font-black text-white text-base md:text-xl">DA</span>
                   </div>
                </div>
                <div>
                    <div className="font-bold text-base md:text-lg uppercase tracking-wider">David Asante</div>
                    <div className="font-mono text-[10px] md:text-xs text-[#FF6600] uppercase">Executive Director // Trendzeta</div>
                </div>
            </div>
         </div>
      </div>

      {/* Principles Grid */}
      <div>
         <div className="flex items-end justify-between mb-12">
            <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-widest">Operating Principles</h3>
            <div className="font-mono text-xs text-gray-500 hidden sm:block">4 ENTRIES FOUND</div>
         </div>
         
         <div className="grid md:grid-cols-2 gap-px bg-[#333] border border-[#333]">
            {/* Card 1 */}
            <div className="bg-[#050505] p-8 md:p-12 group hover:bg-[#111] transition-colors relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 font-mono text-2xl md:text-4xl font-black text-[#111] group-hover:text-[#FF6600] transition-colors">01</div>
                <div className="mb-8 text-[#FF6600]">
                    <Target size={32} />
                </div>
                <h4 className="text-xl sm:text-2xl md:text-3xl font-black uppercase mb-4 group-hover:translate-x-2 transition-transform duration-300">Data Over Dogma</h4>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    Opinions are expensive. Data is free. We do not brainstorm; we analyze. Every strategic decision is backed by hard telemetry from the market, not gut feelings.
                </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#050505] p-8 md:p-12 group hover:bg-[#111] transition-colors relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 font-mono text-2xl md:text-4xl font-black text-[#111] group-hover:text-[#FF6600] transition-colors">02</div>
                <div className="mb-8 text-[#FF6600]">
                    <Zap size={32} />
                </div>
                <h4 className="text-xl sm:text-2xl md:text-3xl font-black uppercase mb-4 group-hover:translate-x-2 transition-transform duration-300">Speed is Security</h4>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    In a volatile market, the slow are eaten. We operate on high-frequency iteration cycles. We launch, measure, optimize, and repeat while others are still in meetings.
                </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#050505] p-8 md:p-12 group hover:bg-[#111] transition-colors relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 font-mono text-2xl md:text-4xl font-black text-[#111] group-hover:text-[#FF6600] transition-colors">03</div>
                <div className="mb-8 text-[#FF6600]">
                    <Crosshair size={32} />
                </div>
                <h4 className="text-xl sm:text-2xl md:text-3xl font-black uppercase mb-4 group-hover:translate-x-2 transition-transform duration-300">Killer Instinct</h4>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    We play to win. Marketing is warfare for attention and capital. We deploy aggressive strategies designed to capture market share from complacent competitors.
                </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#050505] p-8 md:p-12 group hover:bg-[#111] transition-colors relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 font-mono text-2xl md:text-4xl font-black text-[#111] group-hover:text-[#FF6600] transition-colors">04</div>
                <div className="mb-8 text-[#FF6600]">
                    <ShieldAlert size={32} />
                </div>
                <h4 className="text-xl sm:text-2xl md:text-3xl font-black uppercase mb-4 group-hover:translate-x-2 transition-transform duration-300">Radical Truth</h4>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    No black boxes. You see what we see. Our partners have full access to the raw data, the bad numbers, and the optimization logs.
                </p>
            </div>
         </div>
      </div>

      {/* NEW: The Anti-Agency Comparison */}
      <div className="mt-32 mb-32">
          <div className="flex items-end justify-between mb-16 border-b border-[#333] pb-6">
            <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter">System Architecture vs. Legacy Models</h3>
            <div className="hidden md:block font-mono text-xs text-[#FF6600]">/// COMPARATIVE ANALYSIS</div>
          </div>

          <div className="grid md:grid-cols-2 gap-0 border border-[#333] bg-[#0a0a0a]">
              {/* Left: Traditional */}
              <div className="p-8 md:p-16 border-b md:border-b-0 md:border-r border-[#333] relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[#111] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10 opacity-50 group-hover:opacity-70 transition-opacity">
                      <div className="flex items-center gap-3 mb-8">
                          <X className="text-red-500" />
                          <h4 className="font-mono text-sm uppercase tracking-widest text-red-500">Legacy Agencies</h4>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black uppercase mb-6 line-through decoration-red-500/50">The Old Way</h3>
                      <ul className="space-y-6 font-mono text-sm">
                          <li className="flex justify-between border-b border-[#333] pb-2">
                              <span>Billing Model</span>
                              <span>Hourly / Inputs</span>
                          </li>
                          <li className="flex justify-between border-b border-[#333] pb-2">
                              <span>Focus</span>
                              <span>"Brand Awareness"</span>
                          </li>
                          <li className="flex justify-between border-b border-[#333] pb-2">
                              <span>Reporting</span>
                              <span>Monthly PDF Fluff</span>
                          </li>
                          <li className="flex justify-between border-b border-[#333] pb-2">
                              <span>Speed</span>
                              <span>Weeks to Launch</span>
                          </li>
                      </ul>
                  </div>
              </div>

              {/* Right: Trendzeta */}
              <div className="p-8 md:p-16 relative overflow-hidden bg-[#0a0a0a] border border-[#FF6600]">
                  <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-8">
                          <Check className="text-[#FF6600]" />
                          <h4 className="font-mono text-sm uppercase tracking-widest text-[#FF6600]">Trendzeta Systems</h4>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black uppercase mb-6 text-white">The Engine</h3>
                      <ul className="space-y-6 font-mono text-sm">
                          <li className="flex justify-between border-b border-[#FF6600] pb-2 text-white">
                              <span className="text-gray-400">Billing Model</span>
                              <span className="font-bold">Performance / Outputs</span>
                          </li>
                          <li className="flex justify-between border-b border-[#FF6600] pb-2 text-white">
                              <span className="text-gray-400">Focus</span>
                              <span className="font-bold">Revenue & ROI</span>
                          </li>
                          <li className="flex justify-between border-b border-[#FF6600] pb-2 text-white">
                              <span className="text-gray-400">Reporting</span>
                              <span className="font-bold">Live Data Dashboards</span>
                          </li>
                          <li className="flex justify-between border-b border-[#FF6600] pb-2 text-white">
                              <span className="text-gray-400">Speed</span>
                              <span className="font-bold">Hours to Deploy</span>
                          </li>
                      </ul>
                  </div>
              </div>
          </div>
      </div>

      {/* NEW: The Execution Algorithm */}
      <div className="mt-32">
          <div className="mb-16">
            <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter mb-4">The Growth Algorithm</h3>
            <p className="text-gray-400 max-w-2xl text-base sm:text-lg font-light">
                We don't guess. We follow a recursive loop of hypothesis, execution, analysis, and optimization.
            </p>
          </div>

          <div className="relative border-l border-[#333] ml-4 md:ml-12 space-y-16">
              {/* Step 1 */}
              <div className="relative pl-12 md:pl-24">
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-[#050505] border border-[#FF6600] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#FF6600] rounded-full"></div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                      <div className="bg-[#111] p-4 rounded border border-[#333] text-[#FF6600]">
                          <Terminal size={32} />
                      </div>
                      <div>
                          <span className="font-mono text-xs text-[#FF6600] uppercase block mb-2">Phase_01</span>
                          <h4 className="text-xl sm:text-2xl font-bold uppercase mb-4">Audit & Ingestion</h4>
                          <p className="text-gray-400 max-w-xl leading-relaxed text-sm sm:text-base">
                              We connect to your data sources. We rip apart your previous ad accounts, analytics, and CRM data to find where money is leaking and where opportunities are hiding.
                          </p>
                      </div>
                  </div>
              </div>

               {/* Step 2 */}
              <div className="relative pl-12 md:pl-24">
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-[#050505] border border-[#333] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#666] rounded-full"></div>
                  </div>
                   <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                      <div className="bg-[#111] p-4 rounded border border-[#333] text-white">
                          <Cpu size={32} />
                      </div>
                      <div>
                          <span className="font-mono text-xs text-gray-500 uppercase block mb-2">Phase_02</span>
                          <h4 className="text-xl sm:text-2xl font-bold uppercase mb-4">Strategic Calculation</h4>
                          <p className="text-gray-400 max-w-xl leading-relaxed text-sm sm:text-base">
                              We build the model. Selecting the right channels (Meta, Google, LinkedIn) and designing the creative assets that trigger psychological buying responses.
                          </p>
                      </div>
                  </div>
              </div>

               {/* Step 3 */}
              <div className="relative pl-12 md:pl-24">
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-[#050505] border border-[#333] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#666] rounded-full"></div>
                  </div>
                   <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                      <div className="bg-[#111] p-4 rounded border border-[#333] text-white">
                          <Activity size={32} />
                      </div>
                      <div>
                          <span className="font-mono text-xs text-gray-500 uppercase block mb-2">Phase_03</span>
                          <h4 className="text-xl sm:text-2xl font-bold uppercase mb-4">Deployment & Iteration</h4>
                          <p className="text-gray-400 max-w-xl leading-relaxed text-sm sm:text-base">
                              We go live. Then the real work starts. We monitor real-time performance, killing losing ads within 24 hours and scaling winners immediately.
                          </p>
                      </div>
                  </div>
              </div>

               {/* Step 4 */}
              <div className="relative pl-12 md:pl-24">
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-[#050505] border border-[#FF6600] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#FF6600] rounded-full animate-pulse"></div>
                  </div>
                   <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                      <div className="bg-[#111] p-4 rounded border border-[#333] text-[#FF6600]">
                          <Rocket size={32} />
                      </div>
                      <div>
                          <span className="font-mono text-xs text-[#FF6600] uppercase block mb-2">Phase_04</span>
                          <h4 className="text-xl sm:text-2xl font-bold uppercase mb-4">Scale & Domination</h4>
                          <p className="text-gray-400 max-w-xl leading-relaxed text-sm sm:text-base">
                              Once the unit economics (CAC/LTV) are validated, we unlock the budget. We aggressively scale spend to capture maximum market share.
                          </p>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      
      {/* Final CTA */}
       <div className="mt-40 border-t border-[#333] pt-24 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">Ready to <span className="text-[#FF6600]">Deploy?</span></h2>
             <button 
                onClick={() => navigateTo('start-engine')}
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-[#FF6600] hover:text-white transition-all text-sm sm:text-base"
             >
                Initiate Sequence <Target size={20} />
             </button>
       </div>

    </div>
  </section>
);