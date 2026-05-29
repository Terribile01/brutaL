/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PageId } from '../types';
import { Target, Cpu, TrendingUp, Sparkles } from 'lucide-react';

interface AboutViewProps {
  onPageChange: (page: PageId) => void;
}

export default function AboutView({ onPageChange }: AboutViewProps) {
  const stats = [
    { value: '100/100', label: 'LIGHTHOUSE GOOGLE' },
    { value: '< 0.5s', label: 'VELOCITÀ DI CARICAMENTO' },
    { value: '100%', label: 'CODICE CUSTOM' },
    { value: 'ZERO', label: 'FUFFA O PLUGIN PESANTI' },
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8 text-black" />,
      title: 'Chiarezza Brutale',
      desc: 'Nessun trucco visivo, nessun pop-up ingannevole. Crediamo nella trasparenza radicale: l\'utente fa ciò che è logico e utile per il suo intento d\'acquisto.'
    },
    {
      icon: <Cpu className="w-8 h-8 text-black" />,
      title: 'Ingegneria di precisione',
      desc: 'Siti web concepiti con logica computazionale d\'eccellenza. Zero overhead, zero file spazzatura, solo codice efficiente che rispetta l\'ambiente mobile.'
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-black" />,
      title: 'Focalizzati sulle conversioni',
      desc: 'Un design audace serve per attrarre e incidere sull\'immaginario del lettore, ma la vera bellezza risiede in una transazione d\'affari fluida e funzionale.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-16 py-12 animate-in fade-in duration-200">
      {/* Page Title Header */}
      <div className="mb-14 text-left">
        <span className="bg-black text-white px-3 py-1 font-mono text-xs uppercase font-bold mb-4 inline-block">
          La Filosofia Dietro il Progetto
        </span>
        <h1 className="font-sans text-5xl md:text-7xl uppercase font-black tracking-tight text-black">
          CHI SONO
        </h1>
        <div className="h-1.5 w-32 bg-[#00f93f] mt-3 brutalist-border"></div>
      </div>

      {/* Intro Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-20">
        {/* Left Bio text column */}
        <div className="md:col-span-7 flex flex-col gap-6 text-left font-mono">
          <p className="text-xl font-bold bg-[#00f93f]/20 p-5 border-l-4 border-black text-black">
            "Ciao! Sono Maria Teresa Rogani, la mente dietro Facilissimo Web. Dal mio quartier generale a Macerata, Italia, aiuto aziende e professionisti a liberarsi della fuffa digitale e a costruire una presenza sul web veloce, pulita e micidiale."
          </p>
          <p className="text-sm text-gray-800 leading-relaxed md:text-base">
            Oggi il web è intasato. La maggior parte delle agenzie vende siti web sviluppati con template pesanti, carichi di plugin che rallentano l'esperienza utente e compromettono la sicurezza. È un modello rotto.
          </p>
          <p className="text-sm text-gray-800 leading-relaxed md:text-base font-bold">
            Facilissimo Web nasce per fare l'esatto contrario. Sviluppo interfacce solide e scattanti utilizzando React, Tailwind CSS e moderni moduli JavaScript. Il risultato? Esperienze web brutalmente veloci, originali ed efficienti sul serio.
          </p>
          
          <button
            onClick={() => onPageChange('process')}
            className="self-start mt-4 bg-black text-white px-8 py-4 brutalist-border font-sans uppercase font-extrabold shadow-[8px_8px_0px_#00f93f] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#00f93f] transition-all cursor-pointer"
          >
            SCOPRI COME LAVORO
          </button>
        </div>

        {/* Right Stats Block */}
        <div className="md:col-span-5 grid grid-cols-2 gap-6 w-full">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 brutalist-border shadow-[8px_8px_0px_#000000] flex flex-col justify-center text-center hover:translate-y-[-2px] transition-transform"
            >
              <div className="font-sans text-3xl md:text-4xl font-black text-black mb-2 select-all">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] md:text-xs font-black text-gray-600 leading-none">
                {stat.label}
              </div>
            </div>
          ))}
          
          {/* Decorative Brand Bio Widget */}
          <div className="col-span-2 bg-[#00f93f] p-6 brutalist-border shadow-[10px_10px_0px_#000000] text-left">
            <Sparkles className="w-8 h-8 text-black mb-3 shrink-0 animate-pulse" />
            <h3 className="font-sans text-xl font-black uppercase mb-1">STILE MECCANICO</h3>
            <p className="font-mono text-xs text-black leading-relaxed">
              Dimentica i fronzoli infantili. Il design brutalista è una scelta architettonica mirata: pulizia di esecuzione, tipografia dominante e zero byte sprecati.
            </p>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="border-t-[3px] border-black pt-16">
        <h2 className="font-sans text-3xl md:text-5xl uppercase font-black text-left mb-12">
          VALORI FONDANTI
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {values.map((v, i) => (
            <div 
              key={i} 
              className="bg-white p-8 brutalist-border shadow-[8px_8px_0px_#000000] hover:bg-neutral-50 transition-colors"
            >
              <div className="p-3 bg-[#00f93f] border-2 border-black inline-block mb-6 brutalist-shadow-sm">
                {v.icon}
              </div>
              <h3 className="font-sans text-2xl font-black uppercase mb-3 text-black">
                {v.title}
              </h3>
              <p className="font-mono text-xs text-gray-700 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
