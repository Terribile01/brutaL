/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PageId } from '../types';

interface FooterProps {
  onPageChange: (page: PageId) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (pageId: PageId) => {
    onPageChange(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white w-full border-t-[3px] border-black px-6 md:px-16 py-12 flex flex-col gap-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-8">
        <div>
          <button 
            onClick={() => handleNavClick('home')}
            className="font-sans text-3xl font-black text-white uppercase leading-none tracking-tighter hover:text-[#00f93f] transition-colors cursor-pointer"
          >
            Facilissimo Web
          </button>
          <p className="text-gray-400 text-sm mt-3 font-mono">
            Siti web privi di fuffa commerciale, veloci come fulmini.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 font-sans font-bold uppercase text-sm">
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-white/80 hover:text-[#00f93f] transition-colors"
          >
            LinkedIn
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-white/80 hover:text-[#00f93f] transition-colors"
          >
            Instagram
          </a>
          <a 
            href="https://wa.me/391234567890" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-white/80 hover:text-[#00f93f] transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="pt-8 border-t-[3px] border-white/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="font-mono text-xs text-gray-400">
          © {currentYear} Facilissimo Web di Maria Teresa Rogani - Macerata, Italia. P.IVA IT0123456789
        </div>
        
        <div className="flex gap-6 font-mono text-xs text-gray-400">
          <button 
            onClick={() => handleNavClick('contacts')}
            className="hover:text-[#00f93f] transition-colors text-left"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => handleNavClick('contacts')}
            className="hover:text-[#00f93f] transition-colors text-left"
          >
            Termini e Condizioni
          </button>
        </div>
      </div>
    </footer>
  );
}
