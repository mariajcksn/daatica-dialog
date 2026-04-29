'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import {
  Play,
  TrendingUp,
  TrendingDown,
  Minus,
  Info,
  BarChart2,
  PieChart,
  Activity,
  Target,
  Sparkles,
  CheckCircle2,
  MessageSquare,
  GitBranch
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  Cell,
  Legend
} from 'recharts';
import { type Analyse, type StatusNachricht, VERFUEGBARE_AGENTEN } from '@/lib/types';
import { DebateProgress } from './DebateProgress';

interface AnalysisViewProps {
  analyse?: Analyse;
  analyseStatus?: StatusNachricht;
  onStartAnalyse: () => void;
  istAnalyseAktiv: boolean;
}

// Metric card with tooltip
function MetricCard({
  titel,
  wert,
  prozent,
  beschreibung,
  trend,
  farbe = 'primary'
}: {
  titel: string;
  wert: string | number;
  prozent?: number;
  beschreibung: string;
  trend?: 'up' | 'down' | 'neutral';
  farbe?: 'primary' | 'green' | 'amber' | 'red';
}) {
  const farbKlassen = {
    primary: 'text-primary',
    green: 'text-green-500',
    amber: 'text-amber-500',
    red: 'text-red-500'
  };

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="p-4 rounded-xl bg-secondary/30 border border-border/30 hover:border-border/60 transition-colors cursor-help">
            <div className="flex items-start justify-between mb-2">
              <span className="text-sm text-muted-foreground">{titel}</span>
              <Info className="w-3.5 h-3.5 text-muted-foreground/50" />
            </div>
            <div className="flex items-end gap-2">
              <span className={`text-2xl font-bold ${farbKlassen[farbe]}`}>
                {typeof wert === 'number' ? wert.toFixed(2) : wert}
              </span>
              {trend && (
                <TrendIcon className={`w-4 h-4 mb-1 ${
                  trend === 'up' ? 'text-green-500' :
                  trend === 'down' ? 'text-red-500' :
                  'text-muted-foreground'
                }`} />
              )}
            </div>
            {prozent !== undefined && (
              <Progress value={prozent} className="h-1 mt-2" />
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs">
          <p className="text-sm">{beschreibung}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function AnalysisView({
  analyse,
  analyseStatus,
  onStartAnalyse,
  istAnalyseAktiv
}: AnalysisViewProps) {

  // If analysis is running, show progress
  if (istAnalyseAktiv && analyseStatus) {
    return (
      <div className="max-w-xl mx-auto py-8">
        <DebateProgress status={analyseStatus} gesamtRunden={1} />
      </div>
    );
  }

  // If no analysis yet, show start button
  if (!analyse) {
    return (
      <Card className="card-elevated text-center py-12">
        <CardContent className="space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
            <BarChart2 className="w-8 h-8 text-primary" />
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Analyse starten</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Detaillierte Analyse und Metriken sind noch nicht generiert worden.
              Starten Sie die Analyse, um Konvergenz, Argumentationsmuster und Qualitätsmetriken zu erhalten.
            </p>
          </div>

          <Button
            onClick={onStartAnalyse}
            size="lg"
            className="px-8 bg-primary hover:bg-primary/90 text-primary-foreground glow-amber"
          >
            <Play className="w-5 h-5 mr-2" />
            Analyse starten
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Prepare chart data
  const konvergenzDaten = analyse.konvergenzVerlauf.map(k => ({
    name: `R${k.runde}`,
    runde: k.runde,
    konvergenz: k.wert
  }));

  const qualitaetsDaten = [
    { name: 'Kohärenz', value: analyse.qualitaet.argumentationsKohaerenz * 100 },
    { name: 'Relevanz', value: analyse.qualitaet.relevanz * 100 },
    { name: 'Persona', value: analyse.qualitaet.personaAdhaerenz * 100 }
  ];

  const radarDaten = [
    { subject: 'Diversität', A: analyse.konvergenz.diversitaetScore * 100, fullMark: 100 },
    { subject: 'Neuheit', A: analyse.konvergenz.neuheitsIndex * 100, fullMark: 100 },
    { subject: 'Stil', A: analyse.konvergenz.stilDiversitaet * 100, fullMark: 100 },
    { subject: 'Position', A: analyse.konvergenz.positionsStreuung * 100, fullMark: 100 },
    { subject: 'Themen', A: analyse.konvergenz.themenDimensionalitaet * 100, fullMark: 100 }
  ];

  return (
    <div className="space-y-6">
      {/* Summary Section */}
      <Card className="card-elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Zusammenfassung der Argumente
          </CardTitle>
          <CardDescription>
            Übersicht der Kernargumente und Hauptthemen der Debatte
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground/90 leading-relaxed">
            {analyse.zusammenfassung}
          </p>

          <Separator className="my-4" />

          {/* Main themes */}
          <div>
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              Hauptthemen
            </h4>
            <div className="flex flex-wrap gap-2">
              {analyse.hauptThemen.map((thema, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="px-3 py-1"
                >
                  {thema}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="my-4" />

          {/* Arguments per agent */}
          <div>
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-primary" />
              Kernargumente pro Agent
            </h4>
            <div className="grid gap-3">
              {analyse.argumenteProAgent.map((agentArgs) => {
                const agent = VERFUEGBARE_AGENTEN.find(a => a.id === agentArgs.agentenId);

                return (
                  <div
                    key={agentArgs.agentenId}
                    className="p-3 rounded-lg bg-secondary/20 border border-border/30"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className="w-6 h-6 rounded-md flex items-center justify-center text-white text-xs font-medium"
                        style={{ backgroundColor: agent?.farbe || '#666' }}
                      >
                        {agentArgs.agentenName.substring(0, 1)}
                      </div>
                      <span className="font-medium text-sm">{agentArgs.agentenName}</span>
                    </div>
                    <ul className="space-y-1 pl-8">
                      {agentArgs.kernArgumente.map((arg, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-primary shrink-0" />
                          {arg}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Convergence & Disagreement Charts */}
      <Card className="card-elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Konvergenz & Meinungsverschiedenheiten
          </CardTitle>
          <CardDescription>
            Visualisierung der Entwicklung über die Debattenrunden
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Convergence over rounds */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Konvergenz über Runden
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={konvergenzDaten}>
                    <defs>
                      <linearGradient id="colorKonvergenz" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(38 92% 50%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(38 92% 50%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 20%)" />
                    <XAxis
                      dataKey="name"
                      stroke="hsl(220 10% 55%)"
                      fontSize={12}
                    />
                    <YAxis
                      stroke="hsl(220 10% 55%)"
                      fontSize={12}
                      domain={[0, 1]}
                      tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                    />
                    <Area
                      type="monotone"
                      dataKey="konvergenz"
                      stroke="hsl(38 92% 50%)"
                      strokeWidth={2}
                      fill="url(#colorKonvergenz)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Höhere Werte zeigen zunehmende Übereinstimmung zwischen den Agenten.
              </p>
            </div>

            {/* Diversity Radar */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-primary" />
                Diversitäts-Profil
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarDaten}>
                    <PolarGrid stroke="hsl(220 15% 20%)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      stroke="hsl(220 10% 55%)"
                      fontSize={11}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      stroke="hsl(220 15% 20%)"
                      fontSize={10}
                    />
                    <Radar
                      name="Werte"
                      dataKey="A"
                      stroke="hsl(38 92% 50%)"
                      fill="hsl(38 92% 50%)"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quality Metrics */}
      <Card className="card-elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Qualitätsmetriken
          </CardTitle>
          <CardDescription>
            Bewertung der Argumentationsqualität und Persona-Treue
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
            <MetricCard
              titel="Cosine-Ähnlichkeit"
              wert={analyse.konvergenz.cosinaeAehnlichkeit}
              prozent={analyse.konvergenz.cosinaeAehnlichkeit * 100}
              beschreibung="Maß für die semantische Ähnlichkeit zwischen den Agentenbeiträgen. Höhere Werte bedeuten ähnlichere Argumentationen."
              trend={analyse.konvergenz.cosinaeAehnlichkeit > 0.5 ? 'up' : 'neutral'}
              farbe="primary"
            />
            <MetricCard
              titel="Diversitäts-Score"
              wert={analyse.konvergenz.diversitaetScore}
              prozent={analyse.konvergenz.diversitaetScore * 100}
              beschreibung="Vielfalt der Perspektiven und Argumentationsansätze. Höhere Werte zeigen größere Meinungsvielfalt."
              trend={analyse.konvergenz.diversitaetScore > 0.6 ? 'up' : 'down'}
              farbe="green"
            />
            <MetricCard
              titel="Neuheits-Index"
              wert={analyse.konvergenz.neuheitsIndex}
              prozent={analyse.konvergenz.neuheitsIndex * 100}
              beschreibung="Wie viele neue Argumente und Perspektiven im Verlauf eingebracht wurden."
              trend="neutral"
              farbe="amber"
            />
            <MetricCard
              titel="Polarisierung"
              wert={analyse.konvergenz.polarisierungsIndex}
              prozent={analyse.konvergenz.polarisierungsIndex * 100}
              beschreibung="Grad der gegensätzlichen Positionen. Höhere Werte zeigen stärkere Meinungsverschiedenheiten."
              trend={analyse.konvergenz.polarisierungsIndex > 0.5 ? 'up' : 'neutral'}
              farbe={analyse.konvergenz.polarisierungsIndex > 0.7 ? 'red' : 'amber'}
            />
          </div>

          {/* Quality bars */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Argumentationsqualität</h4>

            {qualitaetsDaten.map((item) => (
              <div key={item.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-medium">{item.value.toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500 rounded-full"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
