import React from 'react';
import { Menu, X, ArrowUpRight, ChevronRight, Hexagon } from 'lucide-react';

interface NavbarProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  setCurrentPage: (page: string) => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ isMenuOpen, toggleMenu, setCurrentPage, currentPage }) => {
  
  const handleNav = (page: string) => {
    setCurrentPage(page);
    if (isMenuOpen) toggleMenu();
  };

  const navItems = [
    { id: 'manifesto', label: 'Manifesto', tag: 'DOC_01' },
    { id: 'protocol', label: 'Protocol', tag: 'SYS_02' },
    { id: 'sector', label: 'Sector Ops', tag: 'SEC_03' },
    { id: 'pricing', label: 'Pricing', tag: 'FIN_04' },
    { id: 'contact-page', label: 'Contact', tag: 'COM_05' },
  ];

  return (
    <>
    <nav className="fixed w-full z-50 bg-[#050505]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <button onClick={() => handleNav('home')} className="group flex items-center gap-3">
          <div className="relative w-8 h-8 flex items-center justify-center">
             <Hexagon className="w-full h-full text-[#FF6600] stroke-[2px] group-hover:rotate-90 transition-transform duration-500" />
             <div className="absolute w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
          <div className="text-lg font-bold tracking-tight leading-none text-left text-white">
             TRENDZETA<span className="text-[#FF6600]">.SYS</span>
          </div>
        </button>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-12">
          <div className="flex gap-1">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`
                  relative px-4 xl:px-6 py-2 font-mono text-xs uppercase tracking-widest transition-all duration-300
                  hover:text-[#FF6600] hover:bg-white/5 border border-transparent hover:border-white/5
                  ${currentPage === item.id ? 'text-[#FF6600] border-white/10 bg-white/5' : 'text-gray-400'}
                `}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="w-px h-8 bg-white/10 mx-2"></div>
          <button 
            onClick={() => handleNav('start-engine')}
            className="group flex items-center gap-2 bg-white text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-[#FF6600] hover:text-white transition-all duration-300"
          >
            Start Engine <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={toggleMenu} className="lg:hidden flex items-center gap-2 group text-white">
          <span className="font-mono text-[10px] uppercase hidden sm:block text-gray-400">Navigation</span>
          <div className="border border-white/20 p-2 group-hover:border-[#FF6600] group-hover:text-[#FF6600] transition-colors bg-white/5">
             {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </div>
        </button>
      </div>
    </nav>

    {/* Mobile Menu Overlay */}
    <div className={`fixed inset-0 bg-[#050505] z-40 transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        {/* Grid Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none"></div>
        
        <div className="h-full flex flex-col max-w-[1400px] mx-auto px-6 relative pt-28 pb-12 overflow-y-auto">
           
           <div className="flex-1 flex flex-col justify-center space-y-4">
              {navItems.map((item) => (
                 <button 
                   key={item.id}
                   onClick={() => handleNav(item.id)}
                   className="group relative flex items-center justify-between border-b border-white/10 py-6 hover:pl-4 transition-all duration-300"
                 >
                    <span className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-gray-500 group-hover:text-white transition-colors">
                       {item.label}
                    </span>
                    <div className="flex items-center gap-3">
                       <span className="font-mono text-xs text-[#FF6600] opacity-0 group-hover:opacity-100 transition-opacity">/// {item.tag}</span>
                       <ChevronRight className="text-[#FF6600] -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                    </div>
                 </button>
              ))}
           </div>

           <div className="mt-8">
              <button 
                   onClick={() => handleNav('start-engine')}
                   className="w-full bg-[#FF6600] text-white py-6 flex items-center justify-between px-8 hover:bg-white hover:text-black transition-all group"
                 >
                    <span className="text-xl font-bold uppercase tracking-widest">
                       Initialize Partnership
                    </span>
                    <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8 mt-8 font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                <div>
                  <p className="text-white mb-2">Coordinates</p>
                  <p>Accra, GH</p>
                  <p>5.6037° N, 0.1870° W</p>
                </div>
                <div className="text-right">
                  <p className="text-white mb-2">System Status</p>
                  <p className="text-[#FF6600] animate-pulse">● OPERATIONAL</p>
                </div>
              </div>
           </div>

        </div>
    </div>
    </>
  );
};