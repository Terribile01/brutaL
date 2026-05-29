/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, Calendar, CheckSquare, Loader2 } from 'lucide-react';

export default function ContactsView() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    messaggio: '',
    consulenzaTipo: 'Custom Web Dev'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Field validations
    if (!formData.nome.trim()) {
      setErrorMsg('Per favore, inserisci il tuo nome.');
      return;
    }
    if (!formData.email.trim() && !formData.whatsapp.trim()) {
      setErrorMsg('Per favore, inserisci almeno un metodo di contatto (Email o WhatsApp).');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        nome: '',
        email: '',
        whatsapp: '',
        messaggio: '',
        consulenzaTipo: 'Custom Web Dev'
      });
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-16 py-12 animate-in fade-in duration-200">
      
      {/* Contact Container Box */}
      <div className="brutalist-border bg-white brutalist-shadow p-8 md:p-16 relative text-left">
        {/* Absolute Ribbon */}
        <div className="absolute -top-6 left-6 md:-left-6 bg-black text-[#00f93f] py-2 px-5 brutalist-border font-sans font-black text-lg uppercase leading-none">
          Parliamo Sinceramente
        </div>

        {/* Title */}
        <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl font-black uppercase mb-8 tracking-tighter text-black leading-none pt-4">
          PRONTO A RENDERE IL TUO SITO <br /> 
          <span className="text-[#006e16] bg-[#00f93f] px-2.5 inline-block rotate-[-0.5deg]">FACILISSIMO?</span>
        </h2>

        {submitted ? (
          // Success Response Screen
          <div className="bg-[#00f93f]/10 p-8 brutalist-border border-black flex flex-col items-center justify-center text-center py-16 animate-in zoom-in-95 duration-200">
            <CheckSquare className="w-16 h-16 text-[#006e16] mb-6 animate-pulse" />
            <h3 className="font-sans text-3xl font-black text-black uppercase mb-4">
              MESSAGGIO INVIATO CON SUCCESSO!
            </h3>
            <p className="font-mono text-sm text-gray-800 max-w-lg mb-8 leading-relaxed">
              Grazie per averci contattati. Maria Teresa Rogani ha memorizzato i tuoi parametri ed effettuerà un audit preliminare gratuito. Ti risponderà su WhatsApp o Email <strong>entro 4 ore lavorative</strong>.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-black text-white px-8 py-3.5 brutalist-border font-sans uppercase font-bold text-sm hover:bg-neutral-900 transition-colors"
            >
              INVIA UN NUOVO MESSAGGIO
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
            
            {/* Left Contact Details block - Col 5 */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <p className="font-mono text-sm leading-relaxed text-gray-800">
                Hai in mente un progetto ambizioso, vuoi eliminare i rallentamenti del tuo vecchio sito o semplicemente ricevere una valutazione sincera? Compila il form.
              </p>
              
              <div className="h-0.5 bg-neutral-200 my-2"></div>

              {/* Email details row */}
              <div className="flex items-center gap-4 group">
                <span className="p-3 bg-neutral-50 brutalist-border group-hover:bg-[#00f93f] transition-all">
                  <Mail className="w-6 h-6 text-black" />
                </span>
                <div className="font-mono text-left">
                  <div className="text-[10px] text-gray-500 font-bold uppercase leading-none mb-1">EMAIL DIRETTA</div>
                  <a href="mailto:info@facilissimoweb.it" className="text-sm font-black text-black underline">
                    info@facilissimoweb.it
                  </a>
                </div>
              </div>

              {/* Phone whatsapp row */}
              <div className="flex items-center gap-4 group">
                <span className="p-3 bg-neutral-50 brutalist-border group-hover:bg-[#00f93f] transition-all">
                  <Phone className="w-6 h-6 text-black" />
                </span>
                <div className="font-mono text-left">
                  <div className="text-[10px] text-gray-500 font-bold uppercase leading-none mb-1">WHATSAPP VELOCE</div>
                  <a href="https://wa.me/391234567890" className="text-sm font-black text-black underline">
                    +39 123 456 7890
                  </a>
                </div>
              </div>

              {/* Availability widget */}
              <div className="flex items-center gap-4 group">
                <span className="p-3 bg-[#00f93f]/10 brutalist-border border-[#006e16]">
                  <Calendar className="w-6 h-6 text-[#006e16]" />
                </span>
                <div className="font-mono text-left">
                  <div className="text-[10px] text-[#006e16] font-bold uppercase leading-none mb-1">DISPONIBILITÀ ATTUALE</div>
                  <span className="text-xs font-black text-black">
                     RICEVO NUOVI PROGETTI ATTIVAMENTE
                  </span>
                </div>
              </div>
            </div>

            {/* Right Contact form panel - Col 7 */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-5">
              {errorMsg && (
                <div className="bg-red-50 text-red-700 p-4 border-l-4 border-red-600 font-mono text-xs font-bold uppercase">
                  ⚠️ {errorMsg}
                </div>
              )}

              {/* Tipo Consulenza select dropdown */}
              <div className="flex flex-col gap-1.5 font-mono text-xs font-bold text-black">
                <label className="uppercase">STRATEGIA RICHIESTA</label>
                <select
                  name="consulenzaTipo"
                  value={formData.consulenzaTipo}
                  onChange={handleInputChange}
                  className="w-full brutalist-border p-3.5 focus:ring-0 focus:border-[#00f93f] bg-white font-semibold text-sm appearance-none cursor-pointer rounded-none"
                >
                  <option value="Custom Web Dev">Sviluppo Web Custom (React/Vite)</option>
                  <option value="WPO Speedup">Ottimizzazione Velocitàestrema</option>
                  <option value="SEO Audit">Consulenza e Ottimizzazione SEO</option>
                  <option value="Bento Strategy">Strategia Multi-Page / Social</option>
                </select>
              </div>

              {/* Name field */}
              <div className="flex flex-col gap-1.5 font-mono text-xs font-bold text-black">
                <input
                  type="text"
                  name="nome"
                  placeholder="IL TUO NOME"
                  value={formData.nome}
                  onChange={handleInputChange}
                  className="w-full brutalist-border p-4 focus:ring-0 focus:border-[#00f93f] font-semibold text-sm bg-white"
                />
              </div>

              {/* Contact parameters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 font-mono text-xs font-bold text-black">
                  <input
                    type="email"
                    name="email"
                    placeholder="EMAIL"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full brutalist-border p-4 focus:ring-0 focus:border-[#00f93f] font-semibold text-sm bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5 font-mono text-xs font-bold text-black">
                  <input
                    type="tel"
                    name="whatsapp"
                    placeholder="WHATSAPP / CELLULARE (OPZIONALE)"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    className="w-full brutalist-border p-4 focus:ring-0 focus:border-[#00f93f] font-semibold text-sm bg-white"
                  />
                </div>
              </div>

              {/* Message field */}
              <div className="flex flex-col gap-1.5 font-mono text-xs font-bold text-black">
                <textarea
                  name="messaggio"
                  rows={4}
                  placeholder="DESCRIVI IL TUO PROGETTO O SITO ATTUALE (OPZIONALE)"
                  value={formData.messaggio}
                  onChange={handleInputChange}
                  className="w-full brutalist-border p-4 focus:ring-0 focus:border-[#00f93f] font-semibold text-sm bg-white resize-y"
                />
              </div>

              {/* Submit CTA button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white py-5 brutalist-border brutalist-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-[5px_5px_0px_#000000] transition-all font-sans text-lg uppercase font-black cursor-pointer tracking-wide flex items-center justify-center gap-3 active:bg-neutral-900"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin text-[#00f93f]" />
                    INVIO IN CORSO...
                  </>
                ) : (
                  'INVIA MESSAGGIO'
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
