import React from 'react';

interface FooterProps {
  setCurrentPage?: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => (
  <footer className="bg-black text-white border-t border-white/10 pt-12 pb-6">
    <div className="max-w-[1400px] mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
        <div>
          <div className="text-2xl font-black tracking-tighter flex items-center gap-2 mb-4">
            <div className="w-4 h-4 bg-[#FF6600] rounded-sm" />
            TRENDZETA
          </div>
          <p className="font-mono text-xs text-gray-500 max-w-xs">
            ENGINEERED IN ACCRA.<br/>
            DEPLOYED GLOBALLY.<br/>
            DATA-DRIVEN DOMINANCE.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 font-mono text-sm">
          <a href="#" className="hover:text-[#FF6600]">LINKEDIN</a>
          <a href="#" className="hover:text-[#FF6600]">TWITTER (X)</a>
          <a href="#" className="hover:text-[#FF6600]">INSTAGRAM</a>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 font-mono text-[10px] text-gray-600 uppercase gap-4">
        <div>© 2025 TRENDZETA SYSTEMS.</div>
        <div>
           LOC: 5.6037° N, 0.1870° W
        </div>
      </div>
    </div>
  </footer>
);