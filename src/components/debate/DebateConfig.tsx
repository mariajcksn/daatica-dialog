'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
  Link,
  FileText,
  Upload,
  Play,
  Minus,
  Plus,
  Info,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import {
  type TextquellenTyp,
  type DebattenKonfiguration,
  VERFUEGBARE_AGENTEN,
  BEISPIEL_PROMPTS
} from '@/lib/types';

interface DebateConfigProps {
  onStartDebate: (config: DebattenKonfiguration) => void;
  onBack: () => void;
}

export function DebateConfig({ onStartDebate, onBack }: DebateConfigProps) {
  const [textquellenTyp, setTextquellenTyp] = useState<TextquellenTyp>('url');
  const [textWert, setTextWert] = useState('');
  const [dateiName, setDateiName] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [ausgewaehlteAgenten, setAusgewaehlteAgenten] = useState<string[]>([
    'marxist', 'strukturalist', 'phaenomenologe', 'dekonstruktivist'
  ]);
  const [rundenAnzahl, setRundenAnzahl] = useState(3);

  const handleAgentToggle = (agentId: string) => {
    setAusgewaehlteAgenten(prev => {
      if (prev.includes(agentId)) {
        if (prev.length <= 3) return prev; // Minimum 3 Agenten
        return prev.filter(id => id !== agentId);
      }
      if (prev.length >= 8) return prev; // Maximum 8 Agenten
      return [...prev, agentId];
    });
  };

  const handleDateiUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDateiName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setTextWert(event.target?.result as string || '');
      };
      reader.readAsText(file);
    }
  };

  const handleStart = () => {
    onStartDebate({
      textquelle: {
        typ: textquellenTyp,
        wert: textWert,
        dateiName: dateiName || undefined
      },
      prompt,
      ausgewaehlteAgenten,
      rundenAnzahl
    });
  };

  const isValid = textWert.trim() !== '' && prompt.trim() !== '' && ausgewaehlteAgenten.length >= 3;

  return (
    <section className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Zurück zur Übersicht
          </Button>

          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="gradient-text">Neue Debatte</span> konfigurieren
          </h1>
          <p className="text-lg text-muted-foreground">
            Wählen Sie eine Textquelle, definieren Sie die Aufgabe und selektieren Sie die teilnehmenden Agenten.
          </p>
        </div>

        {/* Main Configuration Cards */}
        <div className="space-y-6">
          {/* Text Source Selection */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Textquelle auswählen
              </CardTitle>
              <CardDescription>
                Geben Sie den Text ein, den die Agenten analysieren und debattieren sollen.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup
                value={textquellenTyp}
                onValueChange={(v) => setTextquellenTyp(v as TextquellenTyp)}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                {[
                  { value: 'url', label: 'WordPress URL / HTTP API', icon: Link, description: 'Textinhalt von einer URL laden' },
                  { value: 'text', label: 'Text direkt einfügen', icon: FileText, description: 'Text manuell eingeben' },
                  { value: 'datei', label: 'Datei hochladen', icon: Upload, description: 'Markdown oder TXT-Datei' }
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`
                      relative flex flex-col items-start p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
                      ${textquellenTyp === option.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border/50 hover:border-border hover:bg-secondary/30'
                      }
                    `}
                  >
                    <RadioGroupItem value={option.value} className="sr-only" />
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`
                        w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                        ${textquellenTyp === option.value ? 'bg-primary/20' : 'bg-secondary'}
                      `}>
                        <option.icon className={`w-5 h-5 ${textquellenTyp === option.value ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <span className="font-medium">{option.label}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{option.description}</span>
                  </label>
                ))}
              </RadioGroup>

              <Separator className="bg-border/50" />

              {/* Dynamic input based on selection */}
              <div className="space-y-3">
                {textquellenTyp === 'url' && (
                  <>
                    <label className="text-sm font-medium text-foreground">URL eingeben</label>
                    <input
                      type="url"
                      value={textWert}
                      onChange={(e) => setTextWert(e.target.value)}
                      placeholder="https://example.com/blog/artikel-titel"
                      className="w-full px-4 py-3 rounded-lg bg-input border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all text-foreground placeholder:text-muted-foreground"
                    />
                  </>
                )}

                {textquellenTyp === 'text' && (
                  <>
                    <label className="text-sm font-medium text-foreground">Text eingeben</label>
                    <Textarea
                      value={textWert}
                      onChange={(e) => setTextWert(e.target.value)}
                      placeholder="Fügen Sie hier den zu analysierenden Text ein..."
                      className="min-h-[200px] resize-y bg-input border-border/50 focus:border-primary"
                    />
                    <p className="text-xs text-muted-foreground">
                      {textWert.length} Zeichen
                    </p>
                  </>
                )}

                {textquellenTyp === 'datei' && (
                  <>
                    <label className="text-sm font-medium text-foreground">Datei auswählen</label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".md,.txt,.markdown"
                        onChange={handleDateiUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="flex items-center justify-center gap-3 px-6 py-8 rounded-xl border-2 border-dashed border-border/50 hover:border-primary/50 bg-secondary/20 transition-all">
                        <Upload className="w-8 h-8 text-muted-foreground" />
                        <div className="text-center">
                          {dateiName ? (
                            <p className="font-medium text-foreground">{dateiName}</p>
                          ) : (
                            <>
                              <p className="font-medium text-muted-foreground">Klicken oder Datei hierher ziehen</p>
                              <p className="text-sm text-muted-foreground/70">.md, .txt, .markdown</p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Prompt/Task Input */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Aufgabe / Prompt
              </CardTitle>
              <CardDescription>
                Definieren Sie, was die Agenten analysieren und diskutieren sollen.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="z.B. Analysieren Sie die Kapitalismuskritik des Autors, Diskutieren Sie die Erzählstruktur des Textes..."
                className="min-h-[100px] resize-y bg-input border-border/50 focus:border-primary"
              />

              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-muted-foreground mr-2">Beispiele:</span>
                {BEISPIEL_PROMPTS.map((beispiel, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-primary/10 hover:border-primary/50 transition-colors"
                    onClick={() => setPrompt(beispiel)}
                  >
                    {beispiel}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Agent Selection */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-red-500 via-blue-500 to-purple-500" />
                  Agenten auswählen
                </span>
                <Badge variant="secondary" className="font-normal">
                  {ausgewaehlteAgenten.length} / {VERFUEGBARE_AGENTEN.length} ausgewählt
                </Badge>
              </CardTitle>
              <CardDescription>
                Wählen Sie 3-8 Agenten mit unterschiedlichen philosophischen Perspektiven.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {VERFUEGBARE_AGENTEN.map((agent) => {
                  const isSelected = ausgewaehlteAgenten.includes(agent.id);
                  return (
                    <TooltipProvider key={agent.id}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <label
                            className={`
                              flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200
                              ${isSelected
                                ? 'border-primary/50 bg-primary/5'
                                : 'border-border/30 hover:border-border/60 hover:bg-secondary/20'
                              }
                            `}
                          >
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={() => handleAgentToggle(agent.id)}
                              className="mt-0.5"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <div
                                  className="w-3 h-3 rounded-full"
                                  style={{ backgroundColor: agent.farbe }}
                                />
                                <span className="font-semibold text-foreground">{agent.name}</span>
                                <Info className="w-3.5 h-3.5 text-muted-foreground/50" />
                              </div>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {agent.kurzBeschreibung}
                              </p>
                            </div>
                          </label>
                        </TooltipTrigger>
                        <TooltipContent side="right" className="max-w-sm p-4">
                          <p className="font-semibold mb-2">{agent.perspektive}</p>
                          <p className="text-sm text-muted-foreground">{agent.vollBeschreibung}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Rounds Selection */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center text-xs font-bold text-primary">
                  {rundenAnzahl}
                </div>
                Anzahl der Runden
              </CardTitle>
              <CardDescription>
                In jeder Runde reagieren die Agenten aufeinander und vertiefen ihre Argumente.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setRundenAnzahl(Math.max(2, rundenAnzahl - 1))}
                    disabled={rundenAnzahl <= 2}
                    className="h-10 w-10"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>

                  <div className="w-16 text-center">
                    <span className="text-3xl font-bold text-foreground">{rundenAnzahl}</span>
                    <p className="text-xs text-muted-foreground">Runden</p>
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setRundenAnzahl(Math.min(6, rundenAnzahl + 1))}
                    disabled={rundenAnzahl >= 6}
                    className="h-10 w-10"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300 rounded-full"
                    style={{ width: `${((rundenAnzahl - 2) / 4) * 100}%` }}
                  />
                </div>

                <div className="text-sm text-muted-foreground whitespace-nowrap">
                  {rundenAnzahl === 2 && 'Kurz'}
                  {rundenAnzahl === 3 && 'Standard'}
                  {rundenAnzahl === 4 && 'Ausführlich'}
                  {rundenAnzahl >= 5 && 'Intensiv'}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Start Button */}
        <div className="mt-8 flex justify-end">
          <Button
            onClick={handleStart}
            disabled={!isValid}
            size="lg"
            className="px-8 py-6 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground glow-amber transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-5 h-5 mr-2" />
            Debatte starten
          </Button>
        </div>

        {!isValid && (
          <p className="mt-4 text-right text-sm text-muted-foreground">
            {!textWert.trim() && 'Textquelle erforderlich. '}
            {!prompt.trim() && 'Aufgabe/Prompt erforderlich. '}
            {ausgewaehlteAgenten.length < 3 && 'Mindestens 3 Agenten auswählen.'}
          </p>
        )}
      </div>
    </section>
  );
}
