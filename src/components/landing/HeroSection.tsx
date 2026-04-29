'use client';

import { Button } from '@/components/ui/button';
import {
  FileText,
  Users,
  MessageSquare,
  BarChart2,
  ArrowRight,
  ChevronDown
} from 'lucide-react';

interface HeroSectionProps {
  onStart: () => void;
  onLoadExample: () => void;
}

export function HeroSection({ onStart, onLoadExample }: HeroSectionProps) {
  const steps = [
    {
      nummer: 1,
      titel: 'Ihr Thema vorstellen & Frage definieren',
      icon: FileText,
      punkte: [
        'Wählen Sie Ihre Textquelle (URL, Datei-Upload, Direkteingabe).',
        'Formulieren Sie die zentrale Frage oder Aufgabe für die Agenten.'
      ]
    },
    {
      nummer: 2,
      titel: 'Agenten & Rahmen festlegen',
      icon: Users,
      punkte: [
        'Wählen Sie aus bestehenden Sozialen Agenten oder erschaffen Sie neue Charaktere (z.B. Wissenschaftler, Kritiker).',
        'Bestimmen Sie den Kontext und die Tonalität des Dialogs.',
        'Legen Sie die Anzahl der Debattenrunden fest.'
      ]
    },
    {
      nummer: 3,
      titel: 'Die Debatte verfolgen',
      icon: MessageSquare,
      punkte: [
        'Erleben Sie live, wie die Agenten interagieren, argumentieren und aufeinander eingehen.',
        'Beobachten Sie, wie sich die Gedanken im Dialog schärfen und entwickeln.'
      ]
    },
    {
      nummer: 4,
      titel: 'Analyse & Fazit erhalten',
      icon: BarChart2,
      punkte: [
        'Erhalten Sie detaillierte Metriken zu Argumentation, Konvergenz und Diversität.',
        'Eine Zusammenfassung liefert Kernargumente und Erkenntnisse.',
        'Exportieren Sie alle Ergebnisse zur Weiterverarbeitung.'
      ]
    }
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center px-4 py-16 noise-overlay overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/3 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Decorative grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="absolute left-0 top-1/4 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 max-w-5xl mx-auto text-center pt-8">
        {/* Top Bar Text */}
        <div className="animate-in-up mb-8">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse-slow" />
            <span className="text-sm text-muted-foreground font-medium tracking-wide uppercase">
              Sichtbares Denken – Strukturierte Debatten
            </span>
          </div>
        </div>

        {/* Main headline */}
        <h1 className="animate-in-up delay-100 text-5xl md:text-7xl lg:text-8xl mb-4 tracking-tight">
          <span
            className="gradient-text font-normal"
            style={{ fontFamily: "'Cutive Mono', monospace" }}
          >
            Daatica
          </span>
        </h1>

        <p className="animate-in-up delay-100 text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground/90 mb-8">
          Denken im Dialog
        </p>

        {/* Subtitle */}
        <div className="animate-in-up delay-200 max-w-3xl mx-auto mb-12">
          <p className="text-base md:text-lg text-muted-foreground/80 leading-relaxed">
            Soziale Agenten ermöglichen Ihnen, Ihr Thema aus unterschiedlichsten Sichten zu bearbeiten, kontrovers zu diskutieren und so Ihren Denkprozess tiefgreifend zu unterstützen.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="animate-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Button
            onClick={onStart}
            size="lg"
            className="group px-8 py-6 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground glow-amber transition-all duration-300"
          >
            Neue Debatte starten
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={onLoadExample}
            className="px-8 py-6 text-lg font-medium border-border/50 hover:bg-secondary/50 transition-all duration-300"
          >
            Beispiel ansehen
          </Button>
        </div>
      </div>

      {/* Step-by-Step Instructions */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <div className="animate-in-up delay-400 text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            So funktioniert <span className="gradient-text" style={{ fontFamily: "'Cutive Mono', monospace" }}>Daatica</span>: Ihr Weg zu neuen Erkenntnissen
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Daatica orchestriert Ihren Denkprozess von der Vorstellung Ihres Themas über die Debatte bis zum Fazit. Die Debatte ist dabei ein Kern-Feature, das durch weitere Aufgaben vor und nachgelagert werden kann.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="animate-in-up delay-500 grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.nummer}
              className="group p-6 rounded-2xl bg-card/50 border border-border/30 hover:border-primary/30 hover:bg-card/80 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Step Number & Icon */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {step.nummer}
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-3 text-foreground">
                    Schritt {step.nummer}: {step.titel}
                  </h3>
                  <ul className="space-y-2">
                    {step.punkte.map((punkt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{punkt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-muted-foreground/50" />
      </div>
    </section>
  );
}
