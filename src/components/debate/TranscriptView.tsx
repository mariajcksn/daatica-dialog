'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChevronDown, ChevronRight, Quote } from 'lucide-react';
import { type Runde, VERFUEGBARE_AGENTEN } from '@/lib/types';

interface TranscriptViewProps {
  runden: Runde[];
}

export function TranscriptView({ runden }: TranscriptViewProps) {
  const [offeneRunden, setOffeneRunden] = useState<number[]>(
    runden.map(r => r.nummer)
  );

  const toggleRunde = (nummer: number) => {
    setOffeneRunden(prev =>
      prev.includes(nummer)
        ? prev.filter(n => n !== nummer)
        : [...prev, nummer]
    );
  };

  const getAgent = (agentId: string) => {
    return VERFUEGBARE_AGENTEN.find(a => a.id === agentId) || {
      id: agentId,
      name: agentId,
      farbe: 'hsl(220, 15%, 40%)',
      icon: ''
    };
  };

  return (
    <ScrollArea className="h-[calc(100vh-400px)] min-h-[400px]">
      <div className="space-y-4 pr-4">
        {runden.map((runde) => {
          const istOffen = offeneRunden.includes(runde.nummer);

          return (
            <Collapsible
              key={runde.nummer}
              open={istOffen}
              onOpenChange={() => toggleRunde(runde.nummer)}
            >
              <Card className="overflow-hidden border-border/30 hover:border-border/60 transition-colors">
                <CollapsibleTrigger className="w-full">
                  <div className="flex items-center justify-between p-4 hover:bg-secondary/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">{runde.nummer}</span>
                      </div>
                      <div className="text-left">
                        <h3 className="font-semibold text-foreground">Runde {runde.nummer}</h3>
                        <p className="text-sm text-muted-foreground">
                          {runde.beitraege.length} Beiträge
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Agent avatars preview */}
                      <div className="flex -space-x-2">
                        {runde.beitraege.slice(0, 4).map((beitrag, idx) => {
                          const agent = getAgent(beitrag.agentenId);
                          return (
                            <div
                              key={idx}
                              className="w-6 h-6 rounded-full border-2 border-card"
                              style={{ backgroundColor: agent.farbe }}
                              title={agent.name}
                            />
                          );
                        })}
                        {runde.beitraege.length > 4 && (
                          <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs font-medium border-2 border-card">
                            +{runde.beitraege.length - 4}
                          </div>
                        )}
                      </div>

                      {istOffen ? (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="border-t border-border/30">
                    {runde.beitraege.map((beitrag, idx) => {
                      const agent = getAgent(beitrag.agentenId);

                      return (
                        <div
                          key={idx}
                          className="p-5 border-b last:border-b-0 border-border/20"
                          style={{
                            background: `linear-gradient(135deg, ${agent.farbe}08 0%, transparent 50%)`
                          }}
                        >
                          {/* Agent Header */}
                          <div className="flex items-center gap-3 mb-4">
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-semibold text-sm"
                              style={{ backgroundColor: agent.farbe }}
                            >
                              {agent.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-foreground">{agent.name}</h4>
                                <Badge
                                  variant="outline"
                                  className="text-xs px-2"
                                  style={{ borderColor: `${agent.farbe}50`, color: agent.farbe }}
                                >
                                  {VERFUEGBARE_AGENTEN.find(a => a.id === agent.id)?.perspektive || 'Agent'}
                                </Badge>
                              </div>
                            </div>
                            <Quote className="w-5 h-5 text-muted-foreground/30" />
                          </div>

                          {/* Beitrag Content */}
                          <div className="prose-debate text-foreground/90 leading-relaxed pl-13">
                            {beitrag.inhalt.split('\n').map((paragraph, pIdx) => (
                              <p key={pIdx} className="mb-3 last:mb-0">
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          );
        })}

        {runden.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>Noch keine Debattenbeiträge vorhanden.</p>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
