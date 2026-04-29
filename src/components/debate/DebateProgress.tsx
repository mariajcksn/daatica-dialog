'use client';

import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Loader2,
  BookOpen,
  MessageSquare,
  BarChart2,
  CheckCircle2,
  Brain,
  Sparkles
} from 'lucide-react';
import { type StatusNachricht, type DebattenStatus, VERFUEGBARE_AGENTEN } from '@/lib/types';

interface DebateProgressProps {
  status: StatusNachricht;
  gesamtRunden: number;
}

const STATUS_ICONS: Record<DebattenStatus, React.ElementType> = {
  'idle': Loader2,
  'text-laden': BookOpen,
  'text-analysieren': Brain,
  'runde-start': MessageSquare,
  'agent-formuliert': Sparkles,
  'metriken-berechnen': BarChart2,
  'abgeschlossen': CheckCircle2,
  'analyse-start': Brain,
  'argumente-zusammenfassen': MessageSquare,
  'konvergenz-berechnen': BarChart2,
  'analyse-abgeschlossen': CheckCircle2,
  'fehler': Loader2
};

const STATUS_FARBEN: Record<DebattenStatus, string> = {
  'idle': 'text-muted-foreground',
  'text-laden': 'text-amber-500',
  'text-analysieren': 'text-amber-500',
  'runde-start': 'text-blue-500',
  'agent-formuliert': 'text-purple-500',
  'metriken-berechnen': 'text-teal-500',
  'abgeschlossen': 'text-green-500',
  'analyse-start': 'text-amber-500',
  'argumente-zusammenfassen': 'text-purple-500',
  'konvergenz-berechnen': 'text-teal-500',
  'analyse-abgeschlossen': 'text-green-500',
  'fehler': 'text-red-500'
};

export function DebateProgress({ status, gesamtRunden }: DebateProgressProps) {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const Icon = STATUS_ICONS[status.status] || Loader2;
  const farbe = STATUS_FARBEN[status.status] || 'text-muted-foreground';

  const currentAgent = status.aktuellerAgent
    ? VERFUEGBARE_AGENTEN.find(a => a.id === status.aktuellerAgent)
    : null;

  const istAbgeschlossen = status.status === 'abgeschlossen' || status.status === 'analyse-abgeschlossen';
  const fortschritt = status.fortschritt || 0;

  return (
    <Card className="card-elevated overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center space-y-6">
          {/* Animated Icon */}
          <div className={`relative ${istAbgeschlossen ? '' : 'animate-pulse-slow'}`}>
            <div className={`
              w-20 h-20 rounded-2xl flex items-center justify-center
              ${istAbgeschlossen ? 'bg-green-500/20' : 'bg-primary/10'}
            `}>
              <Icon className={`w-10 h-10 ${istAbgeschlossen ? 'text-green-500' : farbe} ${!istAbgeschlossen ? 'animate-spin' : ''}`}
                style={{ animationDuration: '3s' }}
              />
            </div>

            {/* Rotating ring */}
            {!istAbgeschlossen && (
              <div className="absolute inset-0 rounded-2xl border-2 border-primary/20 animate-ping"
                style={{ animationDuration: '2s' }}
              />
            )}
          </div>

          {/* Status Message */}
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">
              {status.nachricht}
              {!istAbgeschlossen && <span className="text-primary">{dots}</span>}
            </h3>

            {/* Current Agent Badge */}
            {currentAgent && status.status === 'agent-formuliert' && (
              <Badge
                variant="outline"
                className="px-3 py-1"
                style={{ borderColor: currentAgent.farbe, color: currentAgent.farbe }}
              >
                <div
                  className="w-2 h-2 rounded-full mr-2"
                  style={{ backgroundColor: currentAgent.farbe }}
                />
                {currentAgent.name} formuliert Argumente
              </Badge>
            )}

            {/* Round indicator */}
            {status.aktuelleRunde !== undefined && (
              <p className="text-sm text-muted-foreground">
                Runde {status.aktuelleRunde} von {gesamtRunden}
              </p>
            )}
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-md space-y-2">
            <Progress
              value={fortschritt}
              className="h-2 bg-secondary"
            />
            <p className="text-xs text-muted-foreground">
              {Math.round(fortschritt)}% abgeschlossen
            </p>
          </div>

          {/* Visual steps */}
          <div className="flex items-center gap-2 pt-4">
            {[
              { label: 'Text laden', aktiv: ['text-laden', 'text-analysieren'].includes(status.status) },
              { label: 'Debatte', aktiv: ['runde-start', 'agent-formuliert'].includes(status.status) },
              { label: 'Metriken', aktiv: status.status === 'metriken-berechnen' },
              { label: 'Fertig', aktiv: status.status === 'abgeschlossen' }
            ].map((step, index, arr) => {
              const istAktiv = step.aktiv;
              const istErledigt = arr.slice(0, index).every((s, i) => {
                const statusIndex = ['text-laden', 'text-analysieren', 'runde-start', 'agent-formuliert', 'metriken-berechnen', 'abgeschlossen'].indexOf(status.status);
                return statusIndex > i;
              });

              return (
                <div key={step.label} className="flex items-center">
                  <div className={`
                    flex flex-col items-center
                  `}>
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300
                      ${istAktiv ? 'bg-primary text-primary-foreground scale-110' :
                        istErledigt ? 'bg-green-500/20 text-green-500' :
                        'bg-secondary text-muted-foreground'}
                    `}>
                      {istErledigt && !istAktiv ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <span className={`
                      text-xs mt-1 transition-colors
                      ${istAktiv ? 'text-foreground font-medium' : 'text-muted-foreground'}
                    `}>
                      {step.label}
                    </span>
                  </div>

                  {index < arr.length - 1 && (
                    <div className={`
                      w-8 h-0.5 mx-1 transition-colors
                      ${istErledigt || istAktiv ? 'bg-primary' : 'bg-border'}
                    `} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
