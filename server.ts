/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Lazy load Gemini client to prevent crash if key is not configured on startup
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    console.warn('WARNING: GEMINI_API_KEY environment variable is not set correctly. Chat will run in local demo mode.');
    return null;
  }
  
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for chatbot
  app.post('/api/chat', async (req: Request, res: Response): Promise<void> => {
    try {
      const { message, history } = req.body;

      if (!message) {
        res.status(400).json({ error: 'Il parametro message è obbligatorio.' });
        return;
      }

      const client = getGeminiClient();

      if (!client) {
        // Fallback demo mode when API Key is missing or default placeholder
        setTimeout(() => {
          let responseText = '';
          const msg = message.toLowerCase();
          
          if (msg.includes('ciao') || msg.includes('salve')) {
            responseText = "Ciao! Benvenuto su Facilissimo Web. Sono l'Assistente offline (configura GEMINI_API_KEY nei Segreti per attivare l'AI reale). Come posso aiutarti a digitalizzare ed accelerare il tuo business oggi?";
          } else if (msg.includes('prezzo') || msg.includes('costo') || msg.includes('tariffe')) {
            responseText = "Ogni progetto è unico e customizzato al 100%. Rifiutiamo i template pre-confezionati pesanti. Di solito lo sviluppo parte da un canone chiaro e trasparente. Di cosa ha bisogno la tua attività?";
          } else if (msg.includes('seo') || msg.includes('posizionamento')) {
            responseText = "L'ottimizzazione SEO di Facilissimo Web punta a un codice super pulito per Google Lighthouse 100/100. Ottimizziamo tag strutturali, velocità mobile e contenuti strategici senza fuffa ed espedienti artificiali.";
          } else {
            responseText = `Grazie per il tuo messaggio! "${message}" è una richiesta fantastica. Per fornirti risposte intelligenti in tempo reale, per favore configura la chiave GEMINI_API_KEY nel pannello Secrets di Google AI Studio. Puoi anche inviare un messaggio reale nel modulo contatti qui a sinistra!`;
          }
          res.json({ text: responseText, offline: true });
        }, 600);
        return;
      }

      // Convert history list block to GoogleGenAI SDK contents structure
      const formattedContents = [];
      if (Array.isArray(history)) {
        for (const turn of history) {
          const role = turn.sender === 'user' ? 'user' : 'model';
          formattedContents.push({
            role,
            parts: [{ text: turn.text }]
          });
        }
      }
      
      // Append newest user message
      formattedContents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const systemInstruction = 
        "Sei l'Assistente AI ufficiale di 'Facilissimo Web', un'agenzia premium boutique gestita da Maria Teresa Rogani con sede a Macerata, Italia. " +
        "Sviluppiamo siti web ultra-performanti, scattanti, dal design brutalista e minimalista moderno e ottimizzati SEO per ottenere 100/100 su Google Lighthouse. " +
        "Il nostro motto è 'Facilissimo': soluzioni digitali sincere, pulite, veloci e prive di sovrastrutture commerciali o plugin gonfiati (come Elementor o Wordpress pesanti). " +
        "Parla esclusivamente in lingua italiana, sii intelligente, amichevole, estremamente competente e rispondi con un tono asciutto, diretto ed elegante in pieno spirito Brutalista Industriale. " +
        "Offri consigli di settore su SEO, velocità del codice, web design minimalista strutturato e usabilità. " +
        "Incentiva con eleganza l'utente a compilare il modulo di contatto nella pagina Contatti, oppure a richiedere una consulenza gratuita senza impegno lasciando la loro email o whatsapp.";

      // Call Gemini API utilizing correct syntax
      const geminiResponse = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.8,
        }
      });

      res.json({ text: geminiResponse.text || "Non sono riuscito a generare una risposta utile in questo momento." });
    } catch (error: any) {
      console.error('Error in /api/chat path:', error);
      res.status(500).json({ error: error?.message || 'Errore interno del server durante la generazione della risposta' });
    }
  });

  // Serve static assets / setup Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted in development mode');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log(`Serving static production files from ${distPath}`);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server fully operational on http://0.0.0.0:${PORT}`);
  });
}

startServer();
