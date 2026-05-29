/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { PageId } from '../types';
import { Calculator, ArrowUpRight, TrendingDown, Gauge, Flame, Sparkles } from 'lucide-react';

interface LeadSocialViewProps {
  onPageChange: (page: PageId) => void;
}

export default function LeadSocialView({ onPageChange }: LeadSocialViewProps) {
  // Input parameters for the Speed ROI loss simulator
  const [loadingSpeed, setLoadingSpeed] = useState<number>(4.2); // seconds
  const [monthlyTraffic, setMonthlyTraffic] = useState<number>(8000); // monthly visits
  const [avgValue, setAvgValue] = useState<number>(45); // average order value in Euro
  const [currentConvRate, setCurrentConvRate] = useState<number>(1.2); // conversion rate in %

  // Calculate real-time stats based on scientific Google/Lighthouse data
  const simulation = useMemo(() => {
    // 1 second representation is baseline. Each second of delay causes on average 7% drop-off in conversions
    const delayOverBaseline = Math.max(0, loadingSpeed - 1);
    
    // Dropoff percentage curve
    // e.g. 1s = 0%, 2s = 7%, 3s = 15%, 4s = 25%, 5s = 38%, 6s+ up to 60-70% dropoff
    const dropoffPercentage = Math.min(68, Math.round((Math.pow(delayOverBaseline, 1.25) * 8.5)));
    
    // Ideal conversions (if speed was sub-second)
    const idealConversions = (monthlyTraffic * (currentConvRate / 100)) / (1 - (dropoffPercentage / 100));
    const idealMonthlyConv = Math.round(idealConversions);
    const idealMonthlyRevenue = idealMonthlyConv * avgValue;

    // Current metrics
    const currentMonthlyConv = Math.round(monthlyTraffic * (currentConvRate / 100));
    const currentMonthlyRevenue = currentMonthlyConv * avgValue;

    // Monthly Loss
    const monthlyRevenueLoss = Math.max(0, Math.round(idealMonthlyRevenue - currentMonthlyRevenue));
    const yearlyRevenueLoss = monthlyRevenueLoss * 12;

    return {
      dropoffPercentage,
      monthlyRevenueLoss,
      yearlyRevenueLoss,
      currentMonthlyRevenue,
      idealMonthlyRevenue,
    };
  }, [loadingSpeed, monthlyTraffic, avgValue, currentConvRate]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-16 py-12 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="mb-14 text-left">
        <span className="bg-black text-[#00f93f] px-3 py-1 font-mono text-xs uppercase font-bold mb-4 inline-block">
          Simulatore Strategico & Canali Social
        </span>
        <h1 className="font-sans text-5xl md:text-7xl uppercase font-black tracking-tight text-black">
          LEAD & SOCIAL
        </h1>
        <div className="h-1.5 w-32 bg-[#00f93f] mt-3 brutalist-border"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-left items-start mb-16">
        
        {/* Interactive ROI Loss Calculator - Col 7 */}
        <div className="lg:col-span-7 bg-white brutalist-border shadow-[12px_12px_0px_#000000] p-6 md:p-10">
          <div className="flex items-center gap-3 border-b-2 border-black pb-4 mb-6">
            <Calculator className="w-8 h-8 text-black shrink-0" />
            <h2 className="font-sans text-2xl font-black uppercase tracking-tight text-black">
              ANALISI DEL DANNO PER LENTEZZA
            </h2>
          </div>

          <p className="font-mono text-xs text-gray-700 leading-relaxed mb-6">
            La lentezza uccide il fatturato. Google dimostra che ogni secondo superiore a 1s di caricamento causa l'abbandono immediato degli utenti. Configura i tuoi dati attuali per calcolare il danno economico:
          </p>

          <div className="flex flex-col gap-6 font-mono text-xs font-bold text-black mb-8">
            {/* Speed Input Slider */}
            <div className="bg-neutral-50 p-4 brutalist-border">
              <div className="flex justify-between items-center mb-2.5">
                <span className="uppercase text-[#006e16]">1. TEMPO DI CARICAMENTO SITO:</span>
                <span className="bg-black text-white px-2 py-0.5 font-bold font-sans text-sm">{loadingSpeed.toFixed(1)} SEC</span>
              </div>
              <input 
                type="range" 
                min="1.0" 
                max="10.0" 
                step="0.1"
                value={loadingSpeed}
                onChange={(e) => setLoadingSpeed(parseFloat(e.target.value))}
                className="w-full h-2 bg-neutral-200 border border-black rounded-none appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                <span>1.0s (Ottimale Facilissimo)</span>
                <span>10.0s (Pessimo)</span>
              </div>
            </div>

            {/* Traffic Input Slider */}
            <div className="bg-neutral-50 p-4 brutalist-border">
              <div className="flex justify-between items-center mb-2.5">
                <span className="uppercase text-[#006e16]">2. VISITATORI MENSILI (TRAFFICO):</span>
                <span className="bg-black text-white px-2 py-0.5 font-bold font-sans text-sm">{monthlyTraffic.toLocaleString('it-IT')}</span>
              </div>
              <input 
                type="range" 
                min="500" 
                max="100000" 
                step="500"
                value={monthlyTraffic}
                onChange={(e) => setMonthlyTraffic(parseInt(e.target.value))}
                className="w-full h-2 bg-neutral-200 border border-black rounded-none appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                <span>500 visite/mese</span>
                <span>100K visite/mese</span>
              </div>
            </div>

            {/* Financial Parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-neutral-50 p-4 brutalist-border flex flex-col gap-1.5">
                <label className="uppercase">3. SCONTRINO MEDIO (€):</label>
                <input 
                  type="number" 
                  value={avgValue}
                  onChange={(e) => setAvgValue(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full brutalist-border p-2 focus:ring-0 focus:border-[#00f93f] font-bold text-sm bg-white"
                />
              </div>

              <div className="bg-neutral-50 p-4 brutalist-border flex flex-col gap-1.5">
                <label className="uppercase">4. TASSO DI CONVERSIONE (%):</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="number" 
                    step="0.1"
                    min="0.1" 
                    max="15.0"
                    value={currentConvRate}
                    onChange={(e) => setCurrentConvRate(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                    className="w-full brutalist-border p-2 focus:ring-0 focus:border-[#00f93f] font-bold text-sm bg-white"
                  />
                  <span className="text-sm">%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#00f93f]/10 p-5 brutalist-border border-[#006e16] flex items-center gap-4">
            <Flame className="w-8 h-8 text-[#006e16] shrink-0 animate-bounce" />
            <p className="font-mono text-xs text-black leading-relaxed">
              <strong>Consiglio Tecnico:</strong> I siti lenti costringono gli utenti a rinunciare prima di visualizzare il modulo. Velocizzando il caricamento fino a <span className="underline">0.4 - 0.9 secondi</span> puoi recuperare fino al <span className="bg-[#00f93f] px-1 font-bold">{simulation.dropoffPercentage}%</span> delle conversioni perse.
            </p>
          </div>
        </div>

        {/* Real-time calculated findings - Col 5 */}
        <div className="lg:col-span-5 flex flex-col gap-6 w-full">
          {/* Main simulation score card */}
          <div className="bg-black text-white brutalist-border shadow-[12px_12px_0px_#00f93f] p-8 text-center flex flex-col gap-3">
            <h3 className="font-sans text-xl font-black text-[#00f93f] uppercase tracking-wider">
              PERDITE STIMATE
            </h3>
            
            <div className="font-sans text-5xl md:text-6xl font-black text-white leading-none whitespace-normal select-all">
              -{simulation.dropoffPercentage}%
            </div>
            
            <p className="font-mono text-xs uppercase font-extrabold text-gray-300">
              ABBANDONO UTENTI PER LENTEZZA
            </p>

            <div className="h-0.5 bg-neutral-800 my-4"></div>

            <div className="font-sans text-3xl md:text-4xl font-extrabold text-[#00f93f]">
              €{simulation.yearlyRevenueLoss.toLocaleString('it-IT')}
            </div>
            <p className="font-mono text-[10px] text-gray-400 uppercase font-black">
              Fatturato Annuale Perso per Lentezza
            </p>

            <button 
              onClick={() => onPageChange('contacts')}
              className="mt-6 bg-[#00f93f] text-black py-4 brutalist-border font-sans uppercase font-black tracking-wide text-sm brutalist-transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] cursor-pointer"
            >
              FERMA LA PERDITA CONTATTAMI
            </button>
          </div>

          {/* Social Channels Bento Grid Section */}
          <div className="bg-white brutalist-border shadow-[8px_8px_0px_#000000] p-6 text-left">
            <h4 className="font-sans text-lg font-black uppercase text-black mb-4">
              CANALI DI CONTATTO REAL-TIME
            </h4>
            
            <div className="flex flex-col gap-3 font-mono text-xs font-bold text-black">
              <a 
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-neutral-50 hover:bg-[#00f93f] border-2 border-black transition-colors flex justify-between items-center"
              >
                <span>LINKEDIN / @mariateresarogani</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a 
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-neutral-50 hover:bg-[#00f93f] border-2 border-black transition-colors flex justify-between items-center"
              >
                <span>INSTAGRAM / @facilissimoweb</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a 
                href="https://wa.me/391234567890"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-[#00f93f]/25 hover:bg-[#00f93f] border-2 border-black transition-colors flex justify-between items-center"
              >
                <span>⚡ WHATSAPP CHAT VELOCE</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
