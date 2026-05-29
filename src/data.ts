/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, BlogPost } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-web',
    title: 'Sviluppo Web Custom',
    description: 'Codice pulito, architetture scalabili e prestazioni da urlo. Ogni riga di codice è scritta per servire i tuoi obiettivi di business senza usare page-builder pesanti.',
    icon: 'code',
    techs: ['React', 'Tailwind', 'Node.js', 'Vite'],
    highlight: true,
  },
  {
    id: 'speed-extreme',
    title: 'Velocità Estrema',
    description: 'Pagine incredibilmente scattanti che caricano in meno di 1 secondo. Massimizzi le conversioni e offri un\'esperienza memorabile su mobile e desktop.',
    icon: 'zap',
    techs: ['Lighthouse 100', 'Static-First', 'WPO'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Interfacce brutali ma incredibilmente facili da usare. Eliminiamo il superfluo per concentrare l\'utente solo sulle azioni che contano.',
    icon: 'monitor',
    techs: ['Figma', 'Prototyping', 'User Flows'],
  },
  {
    id: 'seo-organic',
    title: 'Ottimizzazione SEO',
    description: 'Non basta semplicemente essere online. Devi farti trovare quando i clienti cercano attivamente quello che offri. Posizionamento basato su dati reali.',
    icon: 'search',
    techs: ['SEO On-Page', 'Technical SEO', 'Keyword Strategy'],
  }
];

export const WORK_PROCESS = [
  {
    step: '01',
    title: 'Analisi & Strategia',
    description: 'Niente congetture. Studiamo il tuo business, i tuoi clienti e la concorrenza per definire una struttura ad altissima conversione.'
  },
  {
    step: '02',
    title: 'Design Brutale & Chiara',
    description: 'Rimuoviamo ogni pixel inutile. Creiamo un design originale che rispecchia la forza del tuo brand, con una leggibilità estrema e un forte impatto visivo.'
  },
  {
    step: '03',
    title: 'Sviluppo Tecnico Rigido',
    description: 'Scriviamo codice React moderno e super ottimizzato. Nessun framework obsoleto o plugin gonfiati. Prestazioni fluide e animazioni curate nei dettagli.'
  },
  {
    step: '04',
    title: 'Ottimizzazione & Lancio',
    description: 'Certifichiamo il punteggio Lighthouse 100% in prestazioni e SEO, colleghiamo i tracciamenti, configuriamo i domini e lanciamo il tuo nuovo gioiello digitale.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'brutalist-web-design',
    title: 'Perché il Web Design Brutalista sta conquistando il mercato',
    excerpt: 'In un mare di siti tutti uguali e pieni di animazioni pesanti, lo stile minimalista e brutalista si distingue con forza, migliorando conversioni e velocità.',
    content: 'Nel panorama digitale odierno, gli utenti sono stanchi di siti lenti, pieni di pop-up invasivi e grafiche pastello standardizzate che sembrano tutte fotocopie dello stesso template. Il Brutalismo Digitale propone una soluzione opposta: interfacce sincere, forti contrasti, tipografia iconica e velocità istantanea.\n\nQuesto approccio non è solo una scelta estetica audace, è una precisa strategia di conversione: rimuovendo il rumore visivo, l\'utente si concentra interamente sul messaggio e sull\'invito all\'azione.\n\nI vantaggi del brutalismo applicato al web:\n1. Prestazioni superiori grazie alla riduzione del codice superfluo.\n2. Architetture pulite dove il contenuto è sovrano.\n3. Memorabilità del brand: un sito brutalista si fa ricordare rispetto a cento brochure digitali anonime.',
    date: '15 Maggio 2026',
    readTime: '4 min lett',
    category: 'Design',
    slug: 'web-design-brutalista'
  },
  {
    id: 'lighthouse-100-seo',
    title: 'La guida definitiva a Google Lighthouse (e perché conta per il tuo fatturato)',
    excerpt: 'Google premia i siti veloci. Scopri come raggiungere il punteggio massimo di 100/100 e come questo si traduce in posizionamento organico e vendite.',
    content: 'Avere un sito bello non serve a molto se nessuno riesce a trovarlo o se gli utenti lo abbandonano prima ancora che abbia finito di caricarsi su smartphone.\n\nGoogle Lighthouse è lo strumento ufficiale per misurare la qualità tecnica del tuo sito. Un punteggio di 100/100 sulle prestazioni garantisce che la tua azienda si posizioni meglio sui motori di ricerca e che l\'utente non sperimenti frustrazione.\n\nOgni decimo di secondo di ritardo nel caricamento riduce le conversioni fino al 7%. Noi sviluppiamo sempre puntando al massimo punteggio per assicurare il massimo ROI.',
    date: '28 Aprile 2026',
    readTime: '6 min lett',
    category: 'Technical',
    slug: 'guida-lighthouse-100'
  },
  {
    id: 'lead-generation-facile',
    title: 'Come progettare una Landing Page che converte senza trucchi psicologici',
    excerpt: 'Rendilo "facilissimo". La trasparenza e l\'immediatezza spingono all\'azione molto più di timer finti e pop-up ingannevoli. Ecco i principi pratici.',
    content: 'Molti credono che una Landing Page funzionale debba essere piena di pop-up, sconti con conti alla rovescia fittizi e tecniche manipolatorie. La realtà è che gli utenti moderni sanno riconoscere queste tecniche e ne sono infastiditi.\n\nLa vera ricetta per convertire è la CHIAREZZA:\n- Un titolo enorme che spiega cosa fai in 3 secondi.\n- Una gerarchia visuale imbattibile.\n- Un modulo contatti asciutto, pulito e velocissimo.\n\nRendendo il percorso dell\'utente "Facilissimo", abbatti le barriere d\'ingresso ed elevi la fiducia dei tuoi potenziali clienti.',
    date: '10 Aprile 2026',
    readTime: '5 min lett',
    category: 'Marketing',
    slug: 'landing-page-conversione'
  }
];
