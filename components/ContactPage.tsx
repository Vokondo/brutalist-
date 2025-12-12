import React, { useState } from 'react';
import { MapPin, Phone, ArrowUpRight, Terminal, Activity } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [activeField, setActiveField] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'PARTNERSHIP',
    message: ''
  });

  const subjects = ['PARTNERSHIP', 'MEDIA_INQUIRY', 'CAREERS', 'GENERAL_INTEL'];

  return (
    <section className="bg-[#050505] text-white min-h-screen pt-32 pb-24 relative overflow-hidden flex flex-col">
      {/* Background Tech Grid - Simplified Mask for Stability */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 w-full relative z-10 flex-grow flex flex-col">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-white/20 pb-8">
            <div>
                <div className="flex items-center gap-3 mb-4">
                    <Activity className="text-[#FF6600] animate-pulse" size={20} />
                    <span className="font-mono text-xs text-[#FF6600] uppercase tracking-widest">
                        Signal Strength: 100% // ENCRYPTED
                    </span>
                </div>
                <h1 className="text-4xl sm:text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] text-white">
                    Establish <br/> 
                    <span className="text-transparent stroke-text hover:text-white transition-colors duration-500 cursor-crosshair">Uplink.</span>
                </h1>
            </div>
            <div className="hidden md:block text-right pb-2">
                <p className="font-mono text-xs text-gray-500 uppercase mb-1">Response Time</p>
                <p className="text-3xl font-black text-white">&lt; 2 HRS</p>
            </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid lg:grid-cols-12 border-t border-l border-white/20">
            
            {/* Left Column: Comms Array */}
            <div className="lg:col-span-5 border-r border-b border-white/20 bg-[#0a0a0a]/50 backdrop-blur-sm">
                
                {/* Location Block */}
                <div className="p-8 md:p-12 border-b border-white/20 group hover:bg-white/5 transition-colors">
                    <div className="flex justify-between items-start mb-6">
                        <h3 className="text-lg md:text-xl font-bold uppercase flex items-center gap-3">
                             <MapPin className="text-[#FF6600]" size={20} /> Base Operations
                        </h3>
                        <span className="font-mono text-[10px] text-gray-500 border border-gray-800 px-2 py-1 rounded">GH.01</span>
                    </div>
                    <address className="not-italic text-base md:text-lg text-gray-300 space-y-1 font-light leading-relaxed mb-6">
                        Trendzeta Systems HQ<br/>
                        14 Aviation Road, Airport City<br/>
                        Accra, Ghana
                    </address>
                    <div className="font-mono text-xs text-[#FF6600] flex items-center gap-2">
                        <Terminal size={14} />
                        <span>LOC: 5.6037° N, 0.1870° W</span>
                    </div>
                </div>

                {/* Digital Channels */}
                <div className="grid grid-cols-1">
                    <a href="mailto:hello@trendzeta.com" className="p-8 md:p-12 border-b border-white/20 hover:bg-[#FF6600] hover:text-black transition-all group flex justify-between items-center">
                        <div>
                            <span className="font-mono text-xs opacity-60 uppercase block mb-1 group-hover:text-black">General Inquiries</span>
                            <span className="text-xl md:text-2xl font-bold tracking-tight break-all">hello@trendzeta.com</span>
                        </div>
                        <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                    <a href="mailto:growth@trendzeta.com" className="p-8 md:p-12 border-b border-white/20 hover:bg-[#FF6600] hover:text-black transition-all group flex justify-between items-center">
                        <div>
                            <span className="font-mono text-xs opacity-60 uppercase block mb-1 group-hover:text-black">Partnerships</span>
                            <span className="text-xl md:text-2xl font-bold tracking-tight break-all">growth@trendzeta.com</span>
                        </div>
                        <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                    <a href="tel:+233550000000" className="p-8 md:p-12 border-b border-white/20 hover:bg-[#FF6600] hover:text-black transition-all group flex justify-between items-center">
                        <div>
                            <span className="font-mono text-xs opacity-60 uppercase block mb-1 group-hover:text-black">Emergency Ops</span>
                            <span className="text-xl md:text-2xl font-bold tracking-tight">+233 55 000 0000</span>
                        </div>
                        <Phone className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                </div>
            </div>

            {/* Right Column: Transmission Console */}
            <div className="lg:col-span-7 border-r border-b border-white/20 bg-[#050505] relative">
                <div className="absolute top-0 right-0 p-4">
                     <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500 uppercase">
                        <div className="w-2 h-2 bg-[#FF6600] rounded-full animate-ping"></div>
                        <span>Console Active</span>
                     </div>
                </div>

                <div className="p-6 md:p-16">
                    <h3 className="text-2xl sm:text-3xl font-black uppercase mb-12 tracking-tighter">
                        Secure Transmission
                    </h3>

                    <form className="space-y-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className={`group border-b transition-colors duration-300 ${activeField === 'name' ? 'border-[#FF6600]' : 'border-white/20'}`}>
                                <label className="block font-mono text-[10px] text-gray-500 mb-2 uppercase">Identity Code (Name)</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-transparent py-4 text-base md:text-xl text-white outline-none placeholder:text-gray-700"
                                    placeholder="ENTER_ID"
                                    onFocus={() => setActiveField('name')}
                                    onBlur={() => setActiveField(null)}
                                    value={formState.name}
                                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                                />
                            </div>
                            <div className={`group border-b transition-colors duration-300 ${activeField === 'email' ? 'border-[#FF6600]' : 'border-white/20'}`}>
                                <label className="block font-mono text-[10px] text-gray-500 mb-2 uppercase">Return Frequency (Email)</label>
                                <input 
                                    type="email" 
                                    className="w-full bg-transparent py-4 text-base md:text-xl text-white outline-none placeholder:text-gray-700"
                                    placeholder="ENTER_EMAIL"
                                    onFocus={() => setActiveField('email')}
                                    onBlur={() => setActiveField(null)}
                                    value={formState.email}
                                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block font-mono text-[10px] text-gray-500 mb-4 uppercase">Transmission Subject</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                {subjects.map((sub) => (
                                    <button
                                        type="button"
                                        key={sub}
                                        onClick={() => setFormState({...formState, subject: sub})}
                                        className={`
                                            py-3 px-2 border text-[10px] md:text-xs font-mono uppercase transition-all duration-300
                                            ${formState.subject === sub 
                                                ? 'bg-[#FF6600] text-black border-[#FF6600] font-bold' 
                                                : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-white'}
                                        `}
                                    >
                                        {sub.replace('_', ' ')}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={`group border-b transition-colors duration-300 ${activeField === 'message' ? 'border-[#FF6600]' : 'border-white/20'}`}>
                            <label className="block font-mono text-[10px] text-gray-500 mb-2 uppercase">Payload (Message)</label>
                            <textarea 
                                rows={4} 
                                className="w-full bg-transparent py-4 text-base md:text-xl text-white outline-none resize-none placeholder:text-gray-700"
                                placeholder="ENTER_DATA..."
                                onFocus={() => setActiveField('message')}
                                onBlur={() => setActiveField(null)}
                                value={formState.message}
                                onChange={(e) => setFormState({...formState, message: e.target.value})}
                            ></textarea>
                        </div>

                        <button className="w-full bg-white text-black py-6 font-bold uppercase tracking-[0.2em] hover:bg-[#FF6600] hover:text-white transition-all duration-300 flex items-center justify-center gap-3 group mt-8 text-sm md:text-base">
                             Execute Transmission 
                             <ArrowUpRight size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};