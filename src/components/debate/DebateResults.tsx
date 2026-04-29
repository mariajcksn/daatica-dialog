'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  FileText,
  MessageSquare,
  Users,
  BarChart2,
  Download,
  Link,
  Target,
  Clock,
  ArrowLeft,
  Copy,
  Check
} from 'lucide-react';
import { type Debatte, type StatusNachricht, VERFUEGBARE_AGENTEN } from '@/lib/types';
import { TranscriptView } from './TranscriptView';
import { AgentProfiles } from './AgentProfiles';
import { AnalysisView } from './AnalysisView';
import { DebateProgress } from './DebateProgress';

interface DebateResultsProps {
  debatte: Debatte;
  onStartAnalyse: () => void;
  onBack: () => void;
  istAnalyseAktiv: boolean;
  analyseStatus?: StatusNachricht;
}

export function DebateResults({
  debatte,
  onStartAnalyse,
  onBack,
  istAnalyseAktiv,
  analyseStatus
}: DebateResultsProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleCopyUrl = () => {
    if (debatte.konfiguration.textquelle.typ === 'url') {
      navigator.clipboard.writeText(debatte.konfiguration.textquelle.wert);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  const exportAsMarkdown = () => {
    let md = `# Debatte: ${debatte.konfiguration.prompt}\n\n`;
    md += `**Erstellt:** ${debatte.erstelltAm.toLocaleDateString('de-DE')}\n\n`;
    md += `**Textquelle:** ${debatte.konfiguration.textquelle.wert}\n\n`;
    md += `**Agenten:** ${debatte.konfiguration.ausgewaehlteAgenten.map(id =>
      VERFUEGBARE_AGENTEN.find(a => a.id === id)?.name
    ).join(', ')}\n\n`;
    md += `---\n\n`;

    debatte.runden.forEach(runde => {
      md += `## Runde ${runde.nummer}\n\n`;
      runde.beitraege.forEach(beitrag => {
        md += `### ${beitrag.agentenName}\n\n`;
        md += `${beitrag.inhalt}\n\n`;
      });
    });

    if (debatte.analyse) {
      md += `---\n\n## Analyse\n\n`;
      md += `### Zusammenfassung\n\n${debatte.analyse.zusammenfassung}\n\n`;
      md += `### Hauptthemen\n\n${debatte.analyse.hauptThemen.map(t => `- ${t}`).join('\n')}\n\n`;
    }

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `debatte-${debatte.id}.md`;
    a.click();
  };

  const exportAsJson = () => {
    const json = JSON.stringify(debatte, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `debatte-${debatte.id}.json`;
    a.click();
  };

  const istAbgeschlossen = debatte.status.status === 'abgeschlossen';

  // Show progress if debate is running
  if (!istAbgeschlossen) {
    return (
      <section className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-8 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Zurück
          </Button>

          <h1 className="text-3xl font-bold mb-8 text-center">
            <span className="gradient-text">Debatte</span> läuft
          </h1>

          <DebateProgress
            status={debatte.status}
            gesamtRunden={debatte.konfiguration.rundenAnzahl}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Neue Debatte
          </Button>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="gradient-text">Debattenergebnisse</span>
              </h1>
              <p className="text-muted-foreground">
                {debatte.konfiguration.rundenAnzahl} Runden mit {debatte.konfiguration.ausgewaehlteAgenten.length} Agenten
              </p>
            </div>

            <Badge
              variant="outline"
              className="self-start md:self-auto px-3 py-1 border-green-500/50 text-green-500"
            >
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2" />
              Abgeschlossen
            </Badge>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="uebersicht" className="space-y-6">
          <TabsList className="w-full justify-start bg-secondary/30 border border-border/30 p-1 rounded-xl overflow-x-auto flex-nowrap">
            <TabsTrigger
              value="uebersicht"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-4"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Übersicht</span>
            </TabsTrigger>
            <TabsTrigger
              value="transkript"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-4"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Transkript</span>
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-4"
            >
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Persönlichkeiten</span>
            </TabsTrigger>
            <TabsTrigger
              value="analyse"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-4"
            >
              <BarChart2 className="w-4 h-4" />
              <span className="hidden sm:inline">Analyse & Metriken</span>
            </TabsTrigger>
            <TabsTrigger
              value="export"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-4"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="uebersicht" className="space-y-6">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Debatten-Übersicht</CardTitle>
                <CardDescription>
                  Kerndaten der Debattenkonfiguration auf einen Blick
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Source */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Link className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Textquelle</h4>
                    <div className="flex items-center gap-2">
                      <p className="text-foreground font-medium truncate">
                        {debatte.konfiguration.textquelle.typ === 'url'
                          ? debatte.konfiguration.textquelle.wert
                          : debatte.konfiguration.textquelle.typ === 'datei'
                          ? debatte.konfiguration.textquelle.dateiName
                          : 'Direkte Texteingabe'
                        }
                      </p>
                      {debatte.konfiguration.textquelle.typ === 'url' && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={handleCopyUrl}
                        >
                          {copiedUrl ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-muted-foreground" />
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                <Separator className="bg-border/30" />

                {/* Prompt */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Aufgabe / Prompt</h4>
                    <p className="text-foreground font-medium">
                      {debatte.konfiguration.prompt}
                    </p>
                  </div>
                </div>

                <Separator className="bg-border/30" />

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-lg bg-secondary/30">
                    <p className="text-2xl font-bold text-primary">{debatte.konfiguration.rundenAnzahl}</p>
                    <p className="text-sm text-muted-foreground">Runden</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/30">
                    <p className="text-2xl font-bold text-primary">{debatte.konfiguration.ausgewaehlteAgenten.length}</p>
                    <p className="text-sm text-muted-foreground">Agenten</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/30">
                    <p className="text-2xl font-bold text-primary">
                      {debatte.runden.reduce((sum, r) => sum + r.beitraege.length, 0)}
                    </p>
                    <p className="text-sm text-muted-foreground">Beiträge</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/30">
                    <p className="text-2xl font-bold text-primary">
                      {debatte.abgeschlossenAm
                        ? Math.round((debatte.abgeschlossenAm.getTime() - debatte.erstelltAm.getTime()) / 1000)
                        : '-'
                      }s
                    </p>
                    <p className="text-sm text-muted-foreground">Dauer</p>
                  </div>
                </div>

                <Separator className="bg-border/30" />

                {/* Participating Agents */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-3">Teilnehmende Agenten</h4>
                  <div className="flex flex-wrap gap-2">
                    {debatte.konfiguration.ausgewaehlteAgenten.map(id => {
                      const agent = VERFUEGBARE_AGENTEN.find(a => a.id === id);
                      if (!agent) return null;
                      return (
                        <Badge
                          key={id}
                          variant="outline"
                          className="px-3 py-1"
                          style={{ borderColor: `${agent.farbe}50`, color: agent.farbe }}
                        >
                          <div
                            className="w-2 h-2 rounded-full mr-2"
                            style={{ backgroundColor: agent.farbe }}
                          />
                          {agent.name}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transcript Tab */}
          <TabsContent value="transkript">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Debatten-Transkript</CardTitle>
                <CardDescription>
                  Vollständiger Verlauf aller Beiträge nach Runden geordnet
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TranscriptView runden={debatte.runden} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profiles Tab */}
          <TabsContent value="profile">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Persönlichkeiten</CardTitle>
                <CardDescription>
                  Informationen zu den teilnehmenden philosophischen Perspektiven
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AgentProfiles ausgewaehlteAgenten={debatte.konfiguration.ausgewaehlteAgenten} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analyse">
            <AnalysisView
              analyse={debatte.analyse}
              analyseStatus={analyseStatus}
              onStartAnalyse={onStartAnalyse}
              istAnalyseAktiv={istAnalyseAktiv}
            />
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>Export & Optionen</CardTitle>
                <CardDescription>
                  Exportieren Sie die Debatte in verschiedenen Formaten
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    className="h-auto py-6 flex flex-col items-center gap-2"
                    onClick={exportAsMarkdown}
                  >
                    <FileText className="w-8 h-8 text-primary" />
                    <div className="text-center">
                      <p className="font-semibold">Als Markdown exportieren</p>
                      <p className="text-sm text-muted-foreground">Gesamtes Transkript als .md Datei</p>
                    </div>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-auto py-6 flex flex-col items-center gap-2"
                    onClick={exportAsJson}
                  >
                    <Download className="w-8 h-8 text-primary" />
                    <div className="text-center">
                      <p className="font-semibold">Als JSON exportieren</p>
                      <p className="text-sm text-muted-foreground">Strukturierte Daten für weitere Verarbeitung</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
