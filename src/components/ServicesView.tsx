/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SERVICES } from '../data';
import { PageId } from '../types';
import { Code2, Zap, Monitor, Search, ArrowUpRight } from 'lucide-react';

interface ServicesViewProps {
  onPageChange: (page: PageId) => void;
}

export default function ServicesView({ onPageChange }: ServicesViewProps) {
  // Map icons dynamically to support clean rendering
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'code':
        return <Code2 className="w-12 h-12 text-black" />;
      case 'zap':
        return <Zap className="w-12 h-12 text-[#00f93f]" />;
      case 'monitor':
        return <Monitor className="w-12 h-12 text-black" />;
      case 'search':
        return <Search className="w-12 h-12 text-black" />;
      default:
        return <Code2 className="w-12 h-12 text-black" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-16 py-12 animate-in fade-in duration-200">
      {/* Page header exactly as featured in layout */}
      <div className="mb-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <div>
          <span className="bg-black text-[#00f93f] px-3 py-1 font-mono text-xs uppercase font-bold mb-4 inline-block">
            Cosa Faccio
          </span>
          <h1 className="font-sans text-5xl md:text-7xl uppercase font-black tracking-tight text-black">
            SERVIZI
          </h1>
          <div className="h-1.5 w-32 bg-[#00f93f] mt-3 brutalist-border"></div>
        </div>
        <p className="font-mono text-sm max-w-sm text-gray-800 text-left leading-relaxed">
          Soluzioni tecniche avanzate per aziende e professionisti che non si accontentano del solito template preconfezionato lento e anonimo.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
        
        {/* Card 1: Large (Sviluppo Web Custom) - Col Span 8 */}
        <div className="col-span-1 md:col-span-8 bg-white brutalist-border brutalist-shadow p-8 flex flex-col justify-between group hover:bg-[#00f93f]/10 transition-colors brutalist-card-hover min-h-[380px]">
          <div>
            <div className="p-3 bg-neutral-100 border-2 border-black inline-block mb-6 brutalist-shadow-sm">
              <Code2 className="w-12 h-12 text-black" />
            </div>
            <h3 className="font-sans text-3xl font-black uppercase mb-4 text-black flex items-center gap-2">
              Sviluppo Web Custom
              <ArrowUpRight className="w-6 h-6 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="font-mono text-sm text-gray-800 max-w-xl leading-relaxed">
              Codice sorgente pulito e snello, architetture scalabili, e prestazioni istantanee da urlo. Ogni singola riga di codice viene scritta a mano per servire esattamente i tuoi specifici obiettivi di business, riducendo a zero il superfluo.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <span className="px-3 py-1 bg-black text-white font-mono text-xs font-bold uppercase">React 19</span>
            <span className="px-3 py-1 bg-black text-white font-mono text-xs font-bold uppercase">Vite JS</span>
            <span className="px-3 py-1 bg-black text-white font-mono text-xs font-bold uppercase">Tailwind v4</span>
            <span className="px-3 py-1 bg-black text-white font-mono text-xs font-bold uppercase">Node.js</span>
            <span className="px-3 py-1 bg-black text-white font-mono text-xs font-bold uppercase">Server-Side API</span>
          </div>
        </div>

        {/* Card 2: Speed Highlight - Col Span 4 */}
        <div className="col-span-1 md:col-span-4 bg-black text-white brutalist-border brutalist-shadow p-8 flex flex-col justify-center items-center text-center brutalist-card-hover min-h-[380px]">
          <div className="p-4 bg-[#00f93f] border-2 border-black inline-block mb-4 brutalist-shadow-sm text-black rounded-full">
            <Zap className="w-14 h-14 shrink-0 fill-current animate-pulse" />
          </div>
          <h3 className="font-sans text-3xl font-black uppercase text-white tracking-tight">
            Velocità Estrema
          </h3>
          <p className="font-mono text-xs text-[#00f93f] uppercase font-bold mt-2 tracking-widest bg-emerald-950 px-2.5 py-1 brutalist-border">
            LIGHTHOUSE CERTIFIED
          </p>
          <p className="font-mono text-sm mt-4 text-gray-300 leading-relaxed max-w-xs">
            Pagine scattanti che si caricano sul serio in meno di 1 secondo. Ottieni tassi di conversione migliori e massimizzi il posizionamento naturale su Google Mobile.
          </p>
        </div>

        {/* Card 3: UI/UX Wireframe - Col Span 5 */}
        <div className="col-span-1 md:col-span-5 bg-white brutalist-border brutalist-shadow p-8 relative overflow-hidden group brutalist-card-hover flex flex-col justify-between min-h-[360px]">
          <div>
            <div className="p-3 bg-neutral-100 border-2 border-black inline-block mb-5 brutalist-shadow-sm">
              <Monitor className="w-12 h-12 text-black" />
            </div>
            <h3 className="font-sans text-2xl font-black uppercase mb-3 text-black">
              UI/UX Design Strategico
            </h3>
            <p className="font-mono text-sm text-gray-700 leading-relaxed">
              Interfacce audaci ma incredibilmente facili da esplorare. Eliminiamo i fronzoli infantili o decorativi per concentrare l'utente sulle azioni che contano per te.
            </p>
          </div>
          
          {/* Brutalist Wireframe Mock animation */}
          <div className="mt-6 brutalist-border p-4 bg-neutral-50 translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
            <div className="h-2 w-full bg-black mb-2.5"></div>
            <div className="h-2 w-3/4 bg-black mb-2.5"></div>
            <div className="h-2 w-1/2 bg-[#00f93f]"></div>
          </div>
        </div>

        {/* Card 4: SEO Optimization - Col Span 7 */}
        <div className="col-span-1 md:col-span-7 bg-[#00f93f] brutalist-border brutalist-shadow p-8 flex flex-col sm:flex-row gap-8 items-center brutalist-card-hover min-h-[360px]">
          <div className="flex-1">
            <div className="p-3 bg-white border-2 border-black inline-block mb-5 brutalist-shadow-sm">
              <Search className="w-12 h-12 text-black" />
            </div>
            <h3 className="font-sans text-2xl font-black uppercase mb-3 text-black">
              Ottimizzazione SEO
            </h3>
            <p className="font-mono text-sm text-black font-semibold leading-relaxed">
              Non basta semplicemente essere presenti online. Devi emergere quando i potenziali clienti manifestano un intento di ricerca. Posizionamento organico basato su dati analitici reali.
            </p>
          </div>
          
          {/* High Fidelity Google dashboard mock image */}
          <div className="w-full sm:w-48 h-48 object-cover brutalist-border shrink-0 bg-neutral-900 flex items-center justify-center overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvI8w3UB3CKff4AOUOmRSrr0fx2J3f83NJmAc8IVquWg-ff2BB3PTq1RKawnTtVolgZPqlo5rL7zMA1dUkRCmkW63WbvEK-YKeaMFFjhqHSXegC0qKF7kvcWDiabFTBP0x0_QbJhafjlNO0XvSVl7wpDJ9uUiIt_q8f1r8WsrUoVZQrktaT2FZTcT3m2L8S8TndNP2DleHvq1sKwmVPa3eX_VzUoAvONZeXNDo20eQdIUMpYH8zpLyuPKxB60JCW8ILRbUkyH2adQh" 
              alt="SEO Dashboard Data Visualization" 
              className="w-full h-full object-cover select-none"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

      </div>

      {/* Dynamic consulting action trigger block */}
      <div className="mt-16 bg-white brutalist-border shadow-[12px_12px_0px_#000000] p-8 md:p-12 text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-black text-[#00f93f] py-1 px-4 font-mono text-[10px] uppercase font-bold tracking-widest rotate-[45deg] translate-x-8 translate-y-4">
          EXCLUSIVE
        </div>
        <h3 className="font-sans text-3xl font-black uppercase text-black mb-4">
          PROGETTO PERSONALIZZATO?
        </h3>
        <p className="font-mono text-sm text-gray-800 max-w-2xl leading-relaxed mb-6">
          Il tuo business ha esigenze particolari? Sviluppiamo preventivi su misura basati sul calcolo esatto delle ore di ingegneria e del ritorno strategico sull'investimento digitale (ROI).
        </p>
        <button
          onClick={() => onPageChange('contacts')}
          className="bg-[#00f93f] text-black border-2 border-black font-sans px-8 py-4 uppercase font-bold shadow-[6px_6px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] brutalist-transition cursor-pointer"
        >
          Richiedi Studio Preliminare Contatti
        </button>
      </div>
    </div>
  );
}
