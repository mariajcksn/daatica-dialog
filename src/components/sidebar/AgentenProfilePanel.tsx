'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  X,
  Users,
  ChevronDown,
  ChevronRight,
  User,
  Sparkles
} from 'lucide-react';

interface AgentenProfilePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AgentKategorie {
  id: string;
  name: string;
  agenten: string[];
}

const AGENTEN_KATEGORIEN: AgentKategorie[] = [
  {
    id: 'default',
    name: 'Default',
    agenten: ['Dekonstruktivist', 'Phänomenologe', 'Empirist', 'Rhetoriker', 'Marxist', 'Strukturalist', 'Metriker']
  },
  {
    id: 'literaturkritik',
    name: 'Literaturkritik',
    agenten: ['Björn Hayer', 'Sigrid Löffler', 'Ijoma Mangold', 'Andreas Platthaus', 'Iris Radisch', 'Marcel Reich-Ranicki']
  },
  {
    id: 'lyrik',
    name: 'Lyrik',
    agenten: ['Ingeborg Bachmann', 'Hendrik Jackson', 'Paul Celan', 'Alben Nikolai Herbst', 'Wolfgang Hilbig', 'Benjamin Stein', 'Gabriela Mistral', 'Sarah Kirsch']
  },
  {
    id: 'anh-agents',
    name: 'ANH Agents',
    agenten: ['Claude', 'Der Zwilling', 'Grok', 'La KIgnora', 'Ming-Zhì (明智)']
  },
  {
    id: 'analyst',
    name: 'Analyst',
    agenten: ['Debatten-Analyst']
  },
  {
    id: 'wissenschaftler',
    name: 'Wissenschaftler',
    agenten: [
      'Aziz Al-Azmeh', 'Emanuela Cristiani', 'Nena Galanidou', 'Maria Parani',
      'Jaime Alvar Ezquerra', 'Krassimira Daskalova', 'David Gentilcore', 'Kiran Klaus Patel',
      'Tony Ballantyne', 'Hilde De Weerdt', 'Suzanna Ivanic', 'Wlodzimierz Raczkowski',
      'Charlotte Bigg', 'Carole Fink', 'Cheryl Makarewicz', 'Willeke Wendrich'
    ]
  }
];

export function AgentenProfilePanel({ isOpen, onClose }: AgentenProfilePanelProps) {
  const [offeneKategorien, setOffeneKategorien] = useState<string[]>(['default']);

  if (!isOpen) return null;

  const toggleKategorie = (id: string) => {
    setOffeneKategorien(prev =>
      prev.includes(id) ? prev.filter(k => k !== id) : [...prev, id]
    );
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <Card className="relative z-10 w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden card-elevated flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle>Persönlichkeiten</CardTitle>
              <CardDescription>Verfügbare Soziale Agenten nach Kategorien</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>

        <CardContent className="flex-1 overflow-hidden flex flex-col">
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-3">
              {AGENTEN_KATEGORIEN.map((kategorie) => {
                const istOffen = offeneKategorien.includes(kategorie.id);

                return (
                  <Collapsible
                    key={kategorie.id}
                    open={istOffen}
                    onOpenChange={() => toggleKategorie(kategorie.id)}
                  >
                    <CollapsibleTrigger className="w-full">
                      <div className={`
                        flex items-center justify-between p-3 rounded-xl transition-colors
                        ${istOffen ? 'bg-primary/10' : 'bg-secondary/30 hover:bg-secondary/50'}
                      `}>
                        <div className="flex items-center gap-3">
                          <div className={`
                            w-8 h-8 rounded-lg flex items-center justify-center
                            ${istOffen ? 'bg-primary/20' : 'bg-secondary'}
                          `}>
                            <Sparkles className={`w-4 h-4 ${istOffen ? 'text-primary' : 'text-muted-foreground'}`} />
                          </div>
                          <span className={`font-medium ${istOffen ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {kategorie.name}
                          </span>
                          <Badge variant="secondary" className="text-xs">
                            {kategorie.agenten.length}
                          </Badge>
                        </div>
                        {istOffen ? (
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <div className="grid grid-cols-2 gap-2 pt-3 pl-11">
                        {kategorie.agenten.map((agent) => (
                          <div
                            key={agent}
                            className="flex items-center gap-2 p-2 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors cursor-pointer"
                          >
                            <User className="w-4 h-4 text-primary/70" />
                            <span className="text-sm text-foreground truncate">{agent}</span>
                          </div>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                );
              })}
            </div>
          </ScrollArea>

          {/* Moderator Description */}
          <div className="mt-6 p-4 rounded-xl bg-secondary/20 border border-border/30">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Der Moderator führt durch die Debatte der Sozialen Agenten. Er formuliert keine eigenen
              Argumente, sondern gibt jedem Agenten spezifische Impulse, um den Diskurs zu lenken und zu fördern.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
