/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { WORK_PROCESS } from '../data';
import { PageId } from '../types';
import { ShieldCheck, ArrowRight, Settings } from 'lucide-react';

interface ProcessViewProps {
  onPageChange: (page: PageId) => void;
}

export default function ProcessView({ onPageChange }: ProcessViewProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  const detailedTools = [
    ['Figma, Competitor Analysis, Keyword Gap Mapping, UX-Research'],
    ['Brutalist Typographic Grid, Atomic-Design, High-Contrast Palette, Zero-Blob shapes'],
    ['React 19, TypeScript Strict, CSS-Vite bundler, custom API endpoints'],
    ['Google Search Console, Google Analytics 4, DNS Cloudflare, Google Lighthouse audits']
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-16 py-12 animate-in fade-in duration-200">
      {/* Page Title */}
      <div className="mb-14 text-left">
        <span className="bg-black text-white px-3 py-1 font-mono text-xs uppercase font-bold mb-4 inline-block">
          La Catena Di Montaggio
        </span>
        <h1 className="font-sans text-5xl md:text-7xl uppercase font-black tracking-tight text-black">
          COME LAVORO
        </h1>
        <div className="h-1.5 w-32 bg-[#00f93f] mt-3 brutalist-border"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 text-left items-start mb-16">
        {/* Timeline navigation - Col 5 */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <p className="font-mono text-sm text-gray-800 leading-relaxed mb-4">
            Il mio processo di sviluppo segue standard ingegneristici precisi. Ogni fase ha obiettivi chiari, test automatici e deliverable trasparenti. Clicca sui passaggi per approfondire l'esecuzione specifica:
          </p>
          
          <div className="flex flex-col gap-4">
            {WORK_PROCESS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`w-full p-5 text-left brutalist-border transition-all flex items-center justify-between cursor-pointer ${
                  activeStep === idx
                    ? 'bg-[#00f93f] text-black shadow-[6px_6px_0px_#000000] translate-x-1 translate-y-1'
                    : 'bg-white text-black hover:bg-neutral-50 shadow-[4px_4px_0px_#000000]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="font-sans text-2xl font-black">
                    {p.step}
                  </span>
                  <span className="font-sans text-lg font-bold uppercase">
                    {p.title}
                  </span>
                </div>
                <ArrowRight className={`w-5 h-5 transition-transform duration-200 ${activeStep === idx ? 'rotate-90 text-black' : 'text-gray-400'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Expanded Info Panel - Col 7 */}
        <div className="md:col-span-7 bg-white brutalist-border shadow-[12px_12px_0px_#000000] p-8 md:p-10 min-h-[380px] flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b-2 border-black pb-4 mb-6">
              <span className="font-sans text-5xl font-black text-black select-none">
                {WORK_PROCESS[activeStep].step}
              </span>
              <span className="bg-black text-white py-1 px-3 font-mono text-xs font-bold uppercase tracking-widest">
                FASE CORRENTE
              </span>
            </div>

            <h3 className="font-sans text-3xl font-black uppercase text-black mb-4">
              {WORK_PROCESS[activeStep].title}
            </h3>
            
            <p className="font-mono text-sm text-gray-800 leading-relaxed mb-6">
              {WORK_PROCESS[activeStep].description}
            </p>

            <div className="bg-neutral-50 p-4 brutalist-border border-dashed">
              <div className="font-mono text-xs font-black text-[#006e16] uppercase mb-1">
                ⚙️ STRUMENTI E TECNOLOGIE DI FASE
              </div>
              <p className="font-mono text-xs text-gray-700 leading-relaxed">
                {detailedTools[activeStep]}
              </p>
            </div>
          </div>

          <div className="border-t-2 border-black pt-6 mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-black">
              <ShieldCheck className="w-5 h-5 text-[#006e16] shrink-0" />
              <span>Verificato e Certificato</span>
            </div>
            
            <button
              onClick={() => onPageChange('contacts')}
              className="bg-black text-[#00f93f] px-6 py-2 border border-black font-mono text-xs uppercase font-extrabold cursor-pointer hover:bg-neutral-900 transition-colors"
            >
              Richiedi Preventivo Gratuito
            </button>
          </div>
        </div>
      </div>

      {/* Philosophy Callout Card */}
      <div className="bg-black text-white brutalist-border shadow-[8px_8px_0px_#00f93f] p-8 text-left">
        <div className="flex items-start gap-4">
          <Settings className="w-10 h-10 text-[#00f93f] shrink-0 mt-1 animate-spin duration-3000" />
          <div>
            <h4 className="font-sans text-xl font-black uppercase text-white mb-2">
              LA REGOLA DEL CODICE SINCERO
            </h4>
            <p className="font-mono text-xs text-gray-300 leading-relaxed">
              Il motivo per cui i miei siti raggiungono il 100% di prestazioni Lighthouse è l'architettura manuale. Ogni blocco d'interazione, ogni singola chiamata di stato è concepita appositamente per le tue necessità specifiche, riducendo di oltre l'80% il peso complessivo dei file caricati dal browser dell'utente finale.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
