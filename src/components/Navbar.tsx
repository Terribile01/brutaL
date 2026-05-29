/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PageId } from '../types';
import { ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onPageChange: (page: PageId) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Chi sono' },
    { id: 'process', label: 'Come lavoro' },
    { id: 'services', label: 'Servizi' },
    { id: 'lead-social', label: 'Lead & Social' },
    { id: 'blog', label: 'Blog' },
    { id: 'contacts', label: 'Contatti' },
  ];

  const handleNavClick = (pageId: PageId) => {
    onPageChange(pageId);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#f9f9f9] border-b-[3px] border-black flex justify-between items-center h-24 px-6 md:px-16" id="navbar">
        {/* Logo Icon */}
        <button 
          onClick={() => handleNavClick('home')}
          className="font-sans text-[40px] md:text-5xl font-black text-black leading-none uppercase tracking-tighter hover:text-[#006e16] transition-colors cursor-pointer"
        >
          FW
        </button>

        {/* Dropdown Menu - Standard Desktop View */}
        <div className="relative hidden md:block">
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="bg-[#00f93f] text-black px-10 py-3.5 brutalist-border brutalist-shadow brutalist-transition hover:translate-x-1 hover:translate-y-1 hover:shadow-[6px_6px_0px_#000000] font-sans text-lg uppercase font-black flex items-center gap-3 cursor-pointer"
          >
            MENU
            <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-3 w-64 bg-white brutalist-border shadow-[12px_12px_0px_#000000] z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex flex-col">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`p-4 border-b-2 border-black font-sans text-left text-lg font-bold uppercase hover:bg-[#00f93f] hover:text-black transition-colors cursor-pointer ${
                      currentPage === link.id ? 'bg-black text-white' : 'text-black bg-white'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CTA Contattami - Desktop */}
        <button 
          onClick={() => handleNavClick('contacts')}
          className="hidden md:block bg-[#00f93f] text-black px-8 py-3.5 brutalist-border brutalist-shadow brutalist-transition hover:translate-x-1 hover:translate-y-1 hover:shadow-[6px_6px_0px_#000000] font-sans text-base uppercase font-bold cursor-pointer"
        >
          Contattami
        </button>

        {/* Hamburger Menu Toggle - Mobile */}
        <button 
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden p-2 brutalist-border bg-white text-black active:bg-gray-100 cursor-pointer"
        >
          <Menu className="w-7 h-7" />
        </button>
      </nav>

      {/* Mobile Menu Slide-Over */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#f9f9f9] flex flex-col items-center justify-center p-8">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-8 right-8 p-2 brutalist-border bg-white text-black cursor-pointer"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="flex flex-col items-center gap-6 w-full max-w-sm mb-12">
            <span className="font-sans text-3xl font-black tracking-widest text-[#006e16] border-b-4 border-black pb-2 mb-6 uppercase">
              SEZIONI SITO
            </span>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-center font-sans text-3xl uppercase font-extrabold py-3 brutalist-border brutalist-shadow-sm cursor-pointer ${
                  currentPage === link.id 
                    ? 'bg-[#00f93f] text-black' 
                    : 'bg-white text-black active:bg-gray-100'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => handleNavClick('contacts')}
            className="w-full max-w-sm bg-black text-white py-4 brutalist-border brutalist-shadow font-sans text-xl uppercase font-bold text-center cursor-pointer"
          >
            Contattami
          </button>
        </div>
      )}
    </>
  );
}
