'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, ChevronUp, Eye, Target, MessageCircle, Lightbulb } from 'lucide-react';
import { type Agent, VERFUEGBARE_AGENTEN } from '@/lib/types';

interface AgentProfilesProps {
  ausgewaehlteAgenten: string[];
}

export function AgentProfiles({ ausgewaehlteAgenten }: AgentProfilesProps) {
  const [offeneProfile, setOffeneProfile] = useState<string[]>([]);

  const toggleProfil = (id: string) => {
    setOffeneProfile(prev =>
      prev.includes(id)
        ? prev.filter(p => p !== id)
        : [...prev, id]
    );
  };

  const alleOeffnen = () => {
    setOffeneProfile(ausgewaehlteAgenten);
  };

  const alleSchliessen = () => {
    setOffeneProfile([]);
  };

  const agenten = VERFUEGBARE_AGENTEN.filter(a => ausgewaehlteAgenten.includes(a.id));

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {agenten.length} Agenten in dieser Debatte
        </p>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={alleOeffnen}
            className="text-xs"
          >
            Alle öffnen
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={alleSchliessen}
            className="text-xs"
          >
            Alle schließen
          </Button>
        </div>
      </div>

      {/* Agent Cards */}
      <div className="grid gap-3">
        {agenten.map((agent) => {
          const istOffen = offeneProfile.includes(agent.id);

          return (
            <Collapsible
              key={agent.id}
              open={istOffen}
              onOpenChange={() => toggleProfil(agent.id)}
            >
              <Card
                className="overflow-hidden transition-all duration-200"
                style={{
                  borderColor: istOffen ? `${agent.farbe}40` : undefined
                }}
              >
                <CollapsibleTrigger className="w-full">
                  <div className="flex items-center justify-between p-4 hover:bg-secondary/20 transition-colors">
                    <div className="flex items-center gap-4">
                      {/* Agent Avatar */}
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold shadow-lg"
                        style={{ backgroundColor: agent.farbe }}
                      >
                        {agent.name.substring(0, 2).toUpperCase()}
                      </div>

                      <div className="text-left">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">{agent.name}</h3>
                          <Badge
                            variant="outline"
                            className="text-xs"
                            style={{ borderColor: `${agent.farbe}50`, color: agent.farbe }}
                          >
                            {agent.perspektive}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {agent.kurzBeschreibung}
                        </p>
                      </div>
                    </div>

                    <Button variant="ghost" size="sm" className="gap-2">
                      {istOffen ? (
                        <>
                          <span className="text-xs text-muted-foreground">Profil verbergen</span>
                          <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <span className="text-xs text-muted-foreground">Profil anzeigen</span>
                          <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <CardContent className="pt-0 pb-5 px-5">
                    <div
                      className="p-4 rounded-xl"
                      style={{ backgroundColor: `${agent.farbe}08` }}
                    >
                      {/* Full Description */}
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Eye className="w-4 h-4" style={{ color: agent.farbe }} />
                          Vollständige Beschreibung
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {agent.vollBeschreibung}
                        </p>
                      </div>

                      {/* Characteristics */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-border/30">
                        <div className="flex items-start gap-2">
                          <Target className="w-4 h-4 mt-0.5" style={{ color: agent.farbe }} />
                          <div>
                            <p className="text-xs font-medium text-foreground">Fokus</p>
                            <p className="text-xs text-muted-foreground">
                              {agent.id === 'marxist' && 'Klassenstrukturen, Ideologiekritik'}
                              {agent.id === 'strukturalist' && 'Zeichensysteme, Bedeutungsstrukturen'}
                              {agent.id === 'phaenomenologe' && 'Bewusstsein, Erfahrung'}
                              {agent.id === 'dekonstruktivist' && 'Aporien, Widersprüche'}
                              {agent.id === 'empirist' && 'Fakten, Evidenz'}
                              {agent.id === 'rhetoriker' && 'Überzeugungskraft, Stil'}
                              {agent.id === 'metriker' && 'Statistik, Messbarkeit'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <MessageCircle className="w-4 h-4 mt-0.5" style={{ color: agent.farbe }} />
                          <div>
                            <p className="text-xs font-medium text-foreground">Dialogstil</p>
                            <p className="text-xs text-muted-foreground">
                              {agent.id === 'marxist' && 'Kritisch, entlarvend'}
                              {agent.id === 'strukturalist' && 'Analytisch, systematisch'}
                              {agent.id === 'phaenomenologe' && 'Beschreibend, einfühlsam'}
                              {agent.id === 'dekonstruktivist' && 'Hinterfragend, subversiv'}
                              {agent.id === 'empirist' && 'Sachlich, prüfend'}
                              {agent.id === 'rhetoriker' && 'Stilbewusst, überzeugend'}
                              {agent.id === 'metriker' && 'Präzise, quantitativ'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Lightbulb className="w-4 h-4 mt-0.5" style={{ color: agent.farbe }} />
                          <div>
                            <p className="text-xs font-medium text-foreground">Erkenntnisziel</p>
                            <p className="text-xs text-muted-foreground">
                              {agent.id === 'marxist' && 'Herrschaftsverhältnisse aufdecken'}
                              {agent.id === 'strukturalist' && 'Tiefenstrukturen erfassen'}
                              {agent.id === 'phaenomenologe' && 'Wesenszüge erschließen'}
                              {agent.id === 'dekonstruktivist' && 'Bedeutungsoffenheit zeigen'}
                              {agent.id === 'empirist' && 'Wahrheit verifizieren'}
                              {agent.id === 'rhetoriker' && 'Persuasion verstehen'}
                              {agent.id === 'metriker' && 'Objektivität herstellen'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          );
        })}
      </div>
    </div>
  );
}
