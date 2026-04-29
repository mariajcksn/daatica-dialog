'use client';

import { useState, useCallback, useEffect } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Toaster, toast } from 'sonner';
import { Sidebar, type DebatteHistorie } from '@/components/sidebar/Sidebar';
import { EinstellungenPanel } from '@/components/sidebar/EinstellungenPanel';
import { AgentenProfilePanel } from '@/components/sidebar/AgentenProfilePanel';
import { VorlagenPanel } from '@/components/sidebar/VorlagenPanel';
import { HeroSection } from '@/components/landing/HeroSection';
import { DebateConfig } from '@/components/debate/DebateConfig';
import { DebateResults } from '@/components/debate/DebateResults';
import {
  type Debatte,
  type DebattenKonfiguration,
  type StatusNachricht,
  type Runde,
  type Beitrag,
  type Analyse,
  VERFUEGBARE_AGENTEN
} from '@/lib/types';

type AppView = 'landing' | 'config' | 'debate' | 'results';

// Initial debate history
const INITIAL_DEBATTEN: DebatteHistorie[] = [
  {
    id: 'schultens-echos',
    name: 'Schultens - echos',
    agentenAnzahl: 4,
    runden: 3,
    datum: '16.04.26',
    uhrzeit: '12:20',
    status: 'abgeschlossen'
  },
  {
    id: 'celan-todesfuge',
    name: 'Celan - Todesfuge',
    agentenAnzahl: 4,
    runden: 3,
    datum: '16.04.26',
    uhrzeit: '10:20',
    status: 'abgeschlossen'
  }
];

// Simulated debate content for demonstration
const SIMULATED_RESPONSES: Record<string, string[]> = {
  marxist: [
    'Aus marxistischer Perspektive offenbart dieser Text die fundamentalen Widersprüche der kapitalistischen Produktionsweise. Die scheinbar neutrale Sprache verschleiert die Klassenverhältnisse, die dem Diskurs zugrunde liegen.',
    'Ich widerspreche meinen Mitdebattierenden: Ihre Analysen vernachlässigen die materielle Basis. Der Text reproduziert ideologische Strukturen, die den Status quo legitimieren.',
    'Die Dialektik der Klassengesellschaft manifestiert sich hier in der Spannung zwischen dem Gesagten und dem Verschwiegenen. Wessen Interessen dient dieser Text wirklich?'
  ],
  strukturalist: [
    'Eine strukturale Analyse offenbart das System von Differenzen, das diesem Text Bedeutung verleiht. Die binären Oppositionen - etwa zwischen Subjekt und Objekt - bilden die Tiefenstruktur.',
    'Die syntagmatischen Verkettungen des Textes folgen einem erkennbaren Muster. Der Strukturalist sieht hier nicht Intentionen, sondern die Sprache selbst am Werk.',
    'Die paradigmatischen Wahlmöglichkeiten, die der Text nicht realisiert, sind ebenso bedeutsam wie das Gesagte. Bedeutung entsteht durch Abwesenheit.'
  ],
  phaenomenologe: [
    'Lassen wir alle vorgefassten Theorien beiseite und wenden uns der Sache selbst zu. Was zeigt sich uns unmittelbar in der Lektüre dieses Textes?',
    'Die Intentionalität des Bewusstseins richtet sich auf den Text als Phänomen. Die Lebenswelt des Autors schimmert durch die Worte hindurch.',
    'In der phänomenologischen Reduktion erschließt sich das Wesen der beschriebenen Erfahrung. Der leibliche Vollzug des Lesens selbst ist Teil der Bedeutung.'
  ],
  dekonstruktivist: [
    'Der Text unterminiert seine eigenen Prämissen. Die Metaphern, die Ordnung versprechen, öffnen Abgründe der Bedeutung.',
    'Die Aporie ist nicht ein Mangel des Textes, sondern seine Wahrheit. Die Grenzen des Sagbaren werden hier sichtbar.',
    'Ich dekonstruiere nicht den Text von außen - der Text dekonstruiert sich selbst. Die Supplémentarität durchzieht jede Behauptung.'
  ],
  empirist: [
    'Welche empirischen Belege werden für diese Behauptungen angeführt? Der Text vermischt normative und deskriptive Aussagen.',
    'Eine kritische Prüfung der Faktengrundlage ist erforderlich. Viele Aussagen entbehren der empirischen Fundierung.',
    'Aus empirischer Sicht müssen wir zwischen verifizierbaren Tatsachenbehauptungen und spekulativen Interpretationen unterscheiden.'
  ],
  rhetoriker: [
    'Die rhetorische Strategie des Textes setzt auf Pathos und Ethos. Die Verwendung von Anapher und Klimax verstärkt die persuasive Wirkung.',
    'Der Autor etabliert seine Glaubwürdigkeit durch gezielte Topoi. Die dispositio folgt klassischen Mustern der Überzeugungsrede.',
    'Die Stilmittel sind nicht ornamental, sondern argumentativ funktional. Metaphorik und Ironie arbeiten zusammen, um die These zu stützen.'
  ],
  metriker: [
    'Eine quantitative Analyse ergibt: 47% abstrakte Substantive, durchschnittliche Satzlänge 23 Wörter, Flesch-Reading-Ease von 32 - ein anspruchsvoller akademischer Text.',
    'Die Token-Frequenz zeigt Cluster um Schlüsselbegriffe. Die semantische Dichte liegt bei 0.78, was auf konzeptuelle Reichhaltigkeit hindeutet.',
    'Kookkurrenzanalysen offenbaren thematische Netzwerke. Die Argumentationsstruktur lässt sich in 7 distinkte Segmente gliedern.'
  ]
};

export default function Home() {
  const { theme } = useTheme();
  const [view, setView] = useState<AppView>('landing');
  const [debatte, setDebatte] = useState<Debatte | null>(null);
  const [istAnalyseAktiv, setIstAnalyseAktiv] = useState(false);
  const [analyseStatus, setAnalyseStatus] = useState<StatusNachricht | undefined>();
  const [debatten, setDebatten] = useState<DebatteHistorie[]>(INITIAL_DEBATTEN);
  const [aktiveDebatteId, setAktiveDebatteId] = useState<string | undefined>();

  // Panel states
  const [einstellungenOffen, setEinstellungenOffen] = useState(false);
  const [agentenProfileOffen, setAgentenProfileOffen] = useState(false);
  const [vorlagenOffen, setVorlagenOffen] = useState(false);

  const generateId = () => Math.random().toString(36).substring(2, 15);

  const simulateDebate = useCallback(async (config: DebattenKonfiguration) => {
    const neueDebatte: Debatte = {
      id: generateId(),
      konfiguration: config,
      runden: [],
      status: { status: 'text-laden', nachricht: 'Text wird geladen...' },
      erstelltAm: new Date()
    };

    setDebatte(neueDebatte);
    setView('results');
    setAktiveDebatteId(neueDebatte.id);

    // Simulate loading text
    await new Promise(r => setTimeout(r, 1000));
    setDebatte(d => d ? { ...d, status: { status: 'text-analysieren', nachricht: 'Text wird analysiert...' } } : d);

    await new Promise(r => setTimeout(r, 1500));

    // Simulate debate rounds
    const runden: Runde[] = [];

    for (let rundeNr = 1; rundeNr <= config.rundenAnzahl; rundeNr++) {
      setDebatte(d => d ? {
        ...d,
        status: {
          status: 'runde-start',
          nachricht: `Runde ${rundeNr} beginnt...`,
          aktuelleRunde: rundeNr,
          fortschritt: ((rundeNr - 1) / config.rundenAnzahl) * 80
        }
      } : d);

      await new Promise(r => setTimeout(r, 500));

      const beitraege: Beitrag[] = [];

      for (const agentId of config.ausgewaehlteAgenten) {
        const agent = VERFUEGBARE_AGENTEN.find(a => a.id === agentId);
        if (!agent) continue;

        setDebatte(d => d ? {
          ...d,
          status: {
            status: 'agent-formuliert',
            nachricht: `${agent.name} formuliert Argumente...`,
            aktuellerAgent: agentId,
            aktuelleRunde: rundeNr,
            fortschritt: ((rundeNr - 1) / config.rundenAnzahl) * 80 +
                        (config.ausgewaehlteAgenten.indexOf(agentId) / config.ausgewaehlteAgenten.length) * (80 / config.rundenAnzahl)
          }
        } : d);

        await new Promise(r => setTimeout(r, 800 + Math.random() * 400));

        const responses = SIMULATED_RESPONSES[agentId] || ['Keine Antwort verfügbar.'];
        const responseIndex = (rundeNr - 1) % responses.length;

        beitraege.push({
          agentenId: agentId,
          agentenName: agent.name,
          inhalt: responses[responseIndex],
          zeitstempel: new Date()
        });
      }

      runden.push({ nummer: rundeNr, beitraege });
      setDebatte(d => d ? { ...d, runden: [...runden] } : d);
    }

    // Calculate metrics
    setDebatte(d => d ? {
      ...d,
      status: {
        status: 'metriken-berechnen',
        nachricht: 'Metriken werden berechnet...',
        fortschritt: 90
      }
    } : d);

    await new Promise(r => setTimeout(r, 1000));

    // Complete
    const now = new Date();
    setDebatte(d => d ? {
      ...d,
      status: {
        status: 'abgeschlossen',
        nachricht: 'Debatte abgeschlossen',
        fortschritt: 100
      },
      abgeschlossenAm: now
    } : d);

    // Add to history
    const neueHistorie: DebatteHistorie = {
      id: neueDebatte.id,
      name: config.prompt.substring(0, 30) + (config.prompt.length > 30 ? '...' : ''),
      agentenAnzahl: config.ausgewaehlteAgenten.length,
      runden: config.rundenAnzahl,
      datum: now.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' }),
      uhrzeit: now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
      status: 'abgeschlossen'
    };
    setDebatten(prev => [neueHistorie, ...prev]);

    toast.success('Debatte erfolgreich abgeschlossen!');
  }, []);

  const simulateAnalysis = useCallback(async () => {
    if (!debatte) return;

    setIstAnalyseAktiv(true);

    setAnalyseStatus({ status: 'analyse-start', nachricht: 'Analyse wird gestartet...', fortschritt: 0 });
    await new Promise(r => setTimeout(r, 1000));

    setAnalyseStatus({ status: 'argumente-zusammenfassen', nachricht: 'Argumente werden zusammengefasst...', fortschritt: 30 });
    await new Promise(r => setTimeout(r, 1500));

    setAnalyseStatus({ status: 'konvergenz-berechnen', nachricht: 'Konvergenz wird berechnet...', fortschritt: 60 });
    await new Promise(r => setTimeout(r, 1500));

    setAnalyseStatus({ status: 'analyse-abgeschlossen', nachricht: 'Analyse abgeschlossen', fortschritt: 100 });

    // Generate simulated analysis
    const analyse: Analyse = {
      zusammenfassung: `Die Debatte zeigt eine vielschichtige Auseinandersetzung zwischen ${debatte.konfiguration.ausgewaehlteAgenten.length} philosophischen Perspektiven. Während der Marxist die materiellen Grundlagen und Klasseninteressen betont, fokussiert der Strukturalist auf die sprachlichen Tiefenstrukturen. Der Phänomenologe bringt die unmittelbare Erfahrung ins Spiel, während der Dekonstruktivist die inneren Widersprüche des Textes aufzeigt.`,
      argumenteProAgent: debatte.konfiguration.ausgewaehlteAgenten.map(id => {
        const agent = VERFUEGBARE_AGENTEN.find(a => a.id === id);
        return {
          agentenId: id,
          agentenName: agent?.name || id,
          kernArgumente: [
            'Hauptargument zur Textinterpretation',
            'Kritik an alternativen Perspektiven',
            'Methodische Positionierung'
          ]
        };
      }),
      hauptThemen: [
        'Textanalyse',
        'Interpretationsmethodik',
        'Ideologiekritik',
        'Bedeutungskonstitution',
        'Rhetorische Strategien'
      ],
      konvergenz: {
        cosinaeAehnlichkeit: 0.42 + Math.random() * 0.3,
        diversitaetScore: 0.65 + Math.random() * 0.2,
        neuheitsIndex: 0.55 + Math.random() * 0.25,
        stilDiversitaet: 0.7 + Math.random() * 0.2,
        positionsStreuung: 0.6 + Math.random() * 0.25,
        polarisierungsIndex: 0.45 + Math.random() * 0.3,
        themenDimensionalitaet: 0.5 + Math.random() * 0.3
      },
      qualitaet: {
        argumentationsKohaerenz: 0.75 + Math.random() * 0.2,
        relevanz: 0.8 + Math.random() * 0.15,
        personaAdhaerenz: 0.85 + Math.random() * 0.1
      },
      konvergenzVerlauf: Array.from({ length: debatte.konfiguration.rundenAnzahl }, (_, i) => ({
        runde: i + 1,
        wert: 0.3 + (i * 0.1) + Math.random() * 0.15
      })),
      divergenzMatrix: []
    };

    await new Promise(r => setTimeout(r, 500));

    setDebatte(d => d ? { ...d, analyse } : d);
    setIstAnalyseAktiv(false);
    setAnalyseStatus(undefined);

    toast.success('Analyse erfolgreich abgeschlossen!');
  }, [debatte]);

  const handleStartDebate = (config: DebattenKonfiguration) => {
    simulateDebate(config);
  };

  const handleBack = () => {
    if (view === 'config') {
      setView('landing');
    } else if (view === 'results') {
      setDebatte(null);
      setAktiveDebatteId(undefined);
      setView('config');
    }
  };

  const loadExampleDebate = useCallback(() => {
    const exampleConfig: DebattenKonfiguration = {
      textquelle: {
        typ: 'url',
        wert: 'https://example.com/philosophie/text-ueber-kapitalismus'
      },
      prompt: 'Analysieren Sie die Kapitalismuskritik und die rhetorischen Strategien des Autors.',
      ausgewaehlteAgenten: ['marxist', 'strukturalist', 'phaenomenologe', 'dekonstruktivist'],
      rundenAnzahl: 3
    };
    simulateDebate(exampleConfig);
  }, [simulateDebate]);

  const handleDebatteLoeschen = (id: string) => {
    setDebatten(prev => prev.filter(d => d.id !== id));
    if (aktiveDebatteId === id) {
      setAktiveDebatteId(undefined);
      setDebatte(null);
      setView('landing');
    }
    toast.success('Debatte gelöscht');
  };

  const handleDebatteAuswaehlen = (id: string) => {
    setAktiveDebatteId(id);
    // For now, just show a toast - in a real app, this would load the debate
    toast.info('Debatte ausgewählt: ' + debatten.find(d => d.id === id)?.name);
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster
        theme={theme}
        position="top-right"
        toastOptions={{
          style: theme === 'dark' ? {
            background: 'hsl(220 15% 11%)',
            border: '1px solid hsl(220 15% 20%)',
            color: 'hsl(40 15% 92%)'
          } : {
            background: 'hsl(45 25% 98%)',
            border: '1px solid hsl(40 15% 85%)',
            color: 'hsl(220 20% 15%)'
          }
        }}
      />

      {/* Sidebar */}
      <Sidebar
        onNeueDebatte={() => setView('config')}
        onAgentenProfile={() => setAgentenProfileOffen(true)}
        onVorlagen={() => setVorlagenOffen(true)}
        onEinstellungen={() => setEinstellungenOffen(true)}
        onDebatteAuswaehlen={handleDebatteAuswaehlen}
        onDebatteLoeschen={handleDebatteLoeschen}
        debatten={debatten}
        aktiveDebatteId={aktiveDebatteId}
      />

      {/* Panels */}
      <EinstellungenPanel
        isOpen={einstellungenOffen}
        onClose={() => setEinstellungenOffen(false)}
      />
      <AgentenProfilePanel
        isOpen={agentenProfileOffen}
        onClose={() => setAgentenProfileOffen(false)}
      />
      <VorlagenPanel
        isOpen={vorlagenOffen}
        onClose={() => setVorlagenOffen(false)}
      />

      {/* Main Content - offset by sidebar width */}
      <main className="ml-72 min-h-screen">
        {view === 'landing' && (
          <HeroSection
            onStart={() => setView('config')}
            onLoadExample={loadExampleDebate}
          />
        )}

        {view === 'config' && (
          <DebateConfig
            onStartDebate={handleStartDebate}
            onBack={() => setView('landing')}
          />
        )}

        {(view === 'debate' || view === 'results') && debatte && (
          <DebateResults
            debatte={debatte}
            onStartAnalyse={simulateAnalysis}
            onBack={handleBack}
            istAnalyseAktiv={istAnalyseAktiv}
            analyseStatus={analyseStatus}
          />
        )}
      </main>
    </div>
  );
}
