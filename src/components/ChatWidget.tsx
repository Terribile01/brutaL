/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Loader2, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Ciao! Benvenuto su Facilissimo Web. Sono l'Assistente AI del sito. Come posso aiutarti a digitalizzare ed accelerare il tuo business oggi?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Automatically scroll chat container to latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue;
    setInputValue('');

    // Append user message to state
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Map previous dialogues into role representation to keep context intact
      const historyContext = messages
        .filter(m => m.id !== 'welcome')
        .map(m => ({
          sender: m.sender,
          text: m.text
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userText,
          history: historyContext
        })
      });

      if (!res.ok) {
        throw new Error('API request failed');
      }

      const data = await res.json();
      
      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.text,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);

    } catch (err) {
      console.error('Chat AI failure:', err);
      // Fallback response for stability
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'bot',
        text: "Scusami, ho riscontrato una leggera turbolenza nel server. Per favore, prova ad inviare di nuovo la tua richiesta, oppure contattaci direttamente compilando il modulo Contatti a sinistra o via WhatsApp!",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4" id="chat-ai-widget">
      {/* Floating Chat Panel window */}
      {isOpen && (
        <div className="w-[325px] sm:w-[400px] h-[480px] bg-[#f9f9f9] brutalist-border shadow-[12px_12px_0px_#000000] flex flex-col animate-in slide-in-from-bottom-5 duration-200">
          
          {/* Header */}
          <div className="bg-black text-white p-4 flex justify-between items-center border-b-[3px] border-black">
            <div className="flex items-center gap-2.5">
              <Bot className="w-6 h-6 text-[#00f93f]" />
              <span className="font-sans text-base font-black uppercase tracking-tight text-white">
                ASSISTENTE FACILISSIMO
              </span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-[#00f93f] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-[#f9f9f9]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-3.5 border-2 border-black max-w-[85%] font-mono text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#00f93f] text-black self-end shadow-[3px_3px_0px_#000000]'
                    : 'bg-white text-black self-start shadow-[3px_3px_0px_#000000]'
                }`}
              >
                {msg.text}
              </div>
            ))}
            
            {/* Thinking / Load Indicator */}
            {isLoading && (
              <div className="p-3 bg-white text-black border-2 border-black max-w-[50%] self-start shadow-[3px_3px_0px_#000000] flex items-center gap-2 font-mono text-xs font-bold">
                <Loader2 className="w-4 h-4 animate-spin text-[#006e16]" />
                <span>Analisi...</span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Form Text input */}
          <form 
            onSubmit={handleSendMessage}
            className="p-4 border-t-[3px] border-black flex gap-2 bg-white"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Fai una domanda (es. velocità, SEO)..."
              disabled={isLoading}
              className="flex-1 brutalist-border px-3.5 py-2.5 font-mono text-xs outline-none bg-neutral-50 focus:bg-white focus:border-[#00f93f]"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="bg-[#00f93f] p-3 border-2 border-black shadow-[2px_2px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#000000] transition-all cursor-pointer disabled:bg-neutral-100 disabled:text-gray-400 disabled:shadow-none"
            >
              <Send className="w-4 h-4 text-black" />
            </button>
          </form>
          
          <div className="bg-black text-[9px] text-gray-400 font-mono py-1 px-4 flex justify-between items-center border-t-2 border-black uppercase text-center font-bold">
            <span>Powered by Gemini 3.5 Flash</span>
            <div className="flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-[#00f93f]" />
              <span>Real-Time Model</span>
            </div>
          </div>
        </div>
      )}

      {/* FAB Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#00f93f] text-black p-5 border-[3px] border-black shadow-[8px_8px_0px_#000000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_#000000] transition-all flex items-center justify-center rounded-none cursor-pointer z-50 group hover:bg-[#00FF41]"
        title="Apri Assistente AI"
      >
        <Bot className="w-9 h-9 text-black group-hover:rotate-6 transition-transform" />
      </button>
    </div>
  );
}
