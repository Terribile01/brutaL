/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PageId } from '../types';
import { CheckCircle2, ArrowRight, Zap, Code, ShieldCheck } from 'lucide-react';

interface HomeViewProps {
  onPageChange: (page: PageId) => void;
}

export default function HomeView({ onPageChange }: HomeViewProps) {
  return (
    <section className="min-h-[85vh] flex flex-col items-center justify-center text-center px-4 md:px-16 py-16 relative overflow-hidden">
      <div className="z-10 w-full max-w-5xl">
        {/* Decorative Badge */}
        <div className="inline-block bg-black text-[#00f93f] px-4 py-1.5 font-mono text-xs uppercase font-extrabold brutalist-border mb-8 brutalist-shadow-sm">
          📍 MACERATA / ITALIA / GLOBAL
        </div>

        {/* Massive Slogan Heading */}
        <h1 className="font-sans text-5xl sm:text-7xl md:text-8xl uppercase font-black mb-10 tracking-tighter leading-[0.9] text-black">
          WEB DESIGN <br /> 
          <span className="bg-[#00f93f] text-black px-4 py-1 inline-block rotate-[-1deg] brutalist-border mt-2">
            CHE FUNZIONA.
          </span>
        </h1>

        {/* Slogan Description Card */}
        <div className="max-w-3xl mx-auto border-l-[8px] border-black p-6 md:p-8 bg-white brutalist-border text-left mb-12 brutalist-shadow">
          <p className="font-mono text-base md:text-lg leading-relaxed text-black font-semibold">
            Costruisco esperienze digitali che non sono solo belle da vedere, ma progettate scientificamente per convertire. Nessun fronzolo, nessun costruttore pesante inutile, solo performance brutali e chiarezza estrema per il tuo business.
          </p>
        </div>

        {/* CTA and Quality Points Section */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 max-w-3xl mx-auto">
          {/* Main Action Call */}
          <button 
            onClick={() => onPageChange('services')}
            className="w-full md:w-auto bg-[#00f93f] text-black px-12 py-6 brutalist-border shadow-[12px_12px_0px_#000000] brutalist-transition hover:translate-x-1 hover:translate-y-1 hover:shadow-[6px_6px_0px_#000000] font-sans text-xl uppercase font-black tracking-tight cursor-pointer"
          >
            SCOPRI COME
          </button>

          {/* Core Bullet points */}
          <div className="flex flex-col items-start font-mono text-sm md:text-sm font-black uppercase text-black gap-3 bg-[#f3f3f3] p-5 brutalist-border w-full md:w-auto">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#006e16] shrink-0" />
              <span>100% Google Lighthouse</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#006e16] shrink-0" />
              <span>Mobile First Design</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#006e16] shrink-0" />
              <span>Ottimizzazione SEO Pro</span>
            </div>
          </div>
        </div>

        {/* Quick Bento Teaser */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl text-left">
          <div className="bg-white p-6 brutalist-border brutalist-shadow-sm hover:translate-y-[-2px] transition-transform">
            <Zap className="w-10 h-10 text-black mb-4" />
            <h3 className="font-sans text-xl font-black uppercase mb-2">Velocità di Caricamento</h3>
            <p className="font-mono text-xs text-gray-700">Pagine istantanee. Se il tuo sito impiega più di 2 secondi ad aprirsi su mobile, stai regalando clienti preziosi alla concorrenza.</p>
          </div>
          <div className="bg-white p-6 brutalist-border brutalist-shadow-sm hover:translate-y-[-2px] transition-transform">
            <Code className="w-10 h-10 text-black mb-4" />
            <h3 className="font-sans text-xl font-black uppercase mb-2">Zero Strutture Inutili</h3>
            <p className="font-mono text-xs text-gray-700">Rifiutiamo WordPress pesante ed Elementor. Sviluppiamo codice puro in React per la massima sicurezza, flessibilità e fluidità del caricamento.</p>
          </div>
          <div className="bg-white p-6 brutalist-border brutalist-shadow-sm hover:translate-y-[-2px] transition-transform font-bold">
            <ShieldCheck className="w-10 h-10 text-black mb-4" />
            <h3 className="font-sans text-xl font-black uppercase mb-2">Posizionamento SEO</h3>
            <p className="font-mono text-xs text-gray-700">Essere visibili conta tanto quanto essere belli. Strutturiamo tag semantici accurati affinché Google ami la tua azienda fin dal lancio.</p>
          </div>
        </div>
      </div>

      {/* Grid Lines Background */}
      <div className="absolute inset-0 -z-10 opacity-10 brutalist-grid-line pointer-events-none"></div>
    </section>
  );
}
