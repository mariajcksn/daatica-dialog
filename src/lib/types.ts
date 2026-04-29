// Agenten-Definitionen
export interface Agent {
  id: string;
  name: string;
  perspektive: string;
  kurzBeschreibung: string;
  vollBeschreibung: string;
  farbe: string;
  icon: string;
}

// Textquellen
export type TextquellenTyp = 'url' | 'text' | 'datei';

export interface Textquelle {
  typ: TextquellenTyp;
  wert: string;
  dateiName?: string;
}

// Debattenkonfiguration
export interface DebattenKonfiguration {
  textquelle: Textquelle;
  prompt: string;
  ausgewaehlteAgenten: string[];
  rundenAnzahl: number;
}

// Debattenbeitrag
export interface Beitrag {
  agentenId: string;
  agentenName: string;
  inhalt: string;
  zeitstempel: Date;
}

// Debattenrunde
export interface Runde {
  nummer: number;
  beitraege: Beitrag[];
}

// Metriken
export interface KonvergenzMetriken {
  cosinaeAehnlichkeit: number;
  diversitaetScore: number;
  neuheitsIndex: number;
  stilDiversitaet: number;
  positionsStreuung: number;
  polarisierungsIndex: number;
  themenDimensionalitaet: number;
}

export interface QualitaetsMetriken {
  argumentationsKohaerenz: number;
  relevanz: number;
  personaAdhaerenz: number;
}

// Analyse
export interface ArgumentZusammenfassung {
  agentenId: string;
  agentenName: string;
  kernArgumente: string[];
}

export interface Analyse {
  zusammenfassung: string;
  argumenteProAgent: ArgumentZusammenfassung[];
  hauptThemen: string[];
  konvergenz: KonvergenzMetriken;
  qualitaet: QualitaetsMetriken;
  konvergenzVerlauf: { runde: number; wert: number }[];
  divergenzMatrix: { agent1: string; agent2: string; divergenz: number }[];
}

// Debattenstatus
export type DebattenStatus =
  | 'idle'
  | 'text-laden'
  | 'text-analysieren'
  | 'runde-start'
  | 'agent-formuliert'
  | 'metriken-berechnen'
  | 'abgeschlossen'
  | 'analyse-start'
  | 'argumente-zusammenfassen'
  | 'konvergenz-berechnen'
  | 'analyse-abgeschlossen'
  | 'fehler';

export interface StatusNachricht {
  status: DebattenStatus;
  nachricht: string;
  fortschritt?: number;
  aktuellerAgent?: string;
  aktuelleRunde?: number;
}

// Gesamte Debatte
export interface Debatte {
  id: string;
  konfiguration: DebattenKonfiguration;
  runden: Runde[];
  status: StatusNachricht;
  analyse?: Analyse;
  erstelltAm: Date;
  abgeschlossenAm?: Date;
}

// Verfügbare Agenten
export const VERFUEGBARE_AGENTEN: Agent[] = [
  {
    id: 'marxist',
    name: 'Marxist',
    perspektive: 'Historischer Materialismus',
    kurzBeschreibung: 'Fokus auf materielle Verhältnisse und Klassenkampf',
    vollBeschreibung: 'Analysiert Texte als ideologische Produkte materieller Verhältnisse. Fragt stets, wessen Interessen der Text dient, welche Klassenpositionen vertreten werden und wie ökonomische Strukturen das Bewusstsein formen. Deckt verborgene Machtstrukturen und kapitalistische Logiken auf.',
    farbe: 'hsl(0, 72%, 45%)',
    icon: '🔴'
  },
  {
    id: 'strukturalist',
    name: 'Strukturalist',
    perspektive: 'Strukturale Linguistik',
    kurzBeschreibung: 'Analyse von Zeichensystemen und binären Oppositionen',
    vollBeschreibung: 'Untersucht den Text als System von Zeichen und Bedeutungsstrukturen. Identifiziert binäre Oppositionen, paradigmatische und syntagmatische Beziehungen. Betrachtet den Autor als Funktion des Textes, nicht als Ursprung der Bedeutung.',
    farbe: 'hsl(220, 70%, 50%)',
    icon: '🔵'
  },
  {
    id: 'phaenomenologe',
    name: 'Phänomenologe',
    perspektive: 'Phänomenologische Reduktion',
    kurzBeschreibung: 'Unmittelbare Bewusstseinserfahrung und Intentionalität',
    vollBeschreibung: 'Untersucht die unmittelbare Erfahrung des Textes vor jeder theoretischen Deutung. Praktiziert die phänomenologische Reduktion, um die Wesensstrukturen der beschriebenen Phänomene zu erfassen. Fokussiert auf Intentionalität, Zeitbewusstsein und Leiblichkeit.',
    farbe: 'hsl(280, 60%, 50%)',
    icon: '🟣'
  },
  {
    id: 'dekonstruktivist',
    name: 'Dekonstruktivist',
    perspektive: 'Dekonstruktion',
    kurzBeschreibung: 'Aufspüren von Aporien und Widersprüchen',
    vollBeschreibung: 'Spürt die inneren Widersprüche und Aporien des Textes auf. Zeigt, wie der Text seine eigenen Prämissen unterminiert. Hinterfragt binäre Oppositionen und privilegierte Begriffe. Öffnet den Text für eine Vielzahl von Lesarten jenseits der Autorintention.',
    farbe: 'hsl(320, 70%, 45%)',
    icon: '🟤'
  },
  {
    id: 'empirist',
    name: 'Empirist',
    perspektive: 'Empirische Analyse',
    kurzBeschreibung: 'Faktenbasierte Überprüfung und Evidenz',
    vollBeschreibung: 'Prüft alle Behauptungen auf empirische Evidenz und logische Konsistenz. Fordert Belege für jede These ein und identifiziert unbegründete Annahmen. Unterscheidet strikt zwischen normativen Aussagen und deskriptiven Feststellungen.',
    farbe: 'hsl(160, 60%, 40%)',
    icon: '🟢'
  },
  {
    id: 'rhetoriker',
    name: 'Rhetoriker',
    perspektive: 'Rhetorische Analyse',
    kurzBeschreibung: 'Persuasive Strategien und sprachliche Mittel',
    vollBeschreibung: 'Analysiert die rhetorischen Strategien des Textes: Ethos, Pathos, Logos. Identifiziert Stilmittel, Argumentationsmuster und persuasive Techniken. Untersucht, wie der Text sein Publikum zu überzeugen versucht.',
    farbe: 'hsl(38, 80%, 50%)',
    icon: '🟡'
  },
  {
    id: 'metriker',
    name: 'Metriker',
    perspektive: 'Quantitative Analyse',
    kurzBeschreibung: 'Statistische und metrische Textanalyse',
    vollBeschreibung: 'Analysiert den Text mit quantitativen Methoden: Worthäufigkeiten, Satzkomplexität, Lesbarkeitsindizes. Erstellt messbare Kennzahlen zur Textstruktur und Argumentation. Objektiviert die Analyse durch statistische Verfahren.',
    farbe: 'hsl(200, 70%, 45%)',
    icon: '🔷'
  }
];

// Beispiel-Prompts
export const BEISPIEL_PROMPTS = [
  'Analysieren Sie die Kapitalismuskritik des Autors',
  'Diskutieren Sie die Erzählstruktur des Textes',
  'Beurteilen Sie die rhetorischen Mittel',
  'Untersuchen Sie die versteckten Machtstrukturen',
  'Bewerten Sie die logische Konsistenz der Argumentation'
];
