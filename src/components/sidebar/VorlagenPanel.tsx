'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { X, FileText, Plus } from 'lucide-react';

interface VorlagenPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VorlagenPanel({ isOpen, onClose }: VorlagenPanelProps) {
  if (!isOpen) return null;

  const vorlagen = [
    { id: '1', name: 'Literaturanalyse', beschreibung: 'Klassische Textanalyse mit mehreren Perspektiven' },
    { id: '2', name: 'Philosophische Debatte', beschreibung: 'Kontroverse Diskussion philosophischer Thesen' },
    { id: '3', name: 'Wissenschaftskritik', beschreibung: 'Kritische Analyse wissenschaftlicher Texte' }
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <Card className="relative z-10 w-full max-w-lg mx-4 max-h-[90vh] overflow-auto card-elevated">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle>Situationen</CardTitle>
              <CardDescription>Vorgefertigte Debattenvorlagen</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>

        <CardContent className="space-y-4">
          {vorlagen.map((vorlage) => (
            <div
              key={vorlage.id}
              className="p-4 rounded-xl bg-secondary/30 border border-border/30 hover:border-primary/30 hover:bg-secondary/50 transition-all cursor-pointer"
            >
              <h3 className="font-medium text-foreground mb-1">{vorlage.name}</h3>
              <p className="text-sm text-muted-foreground">{vorlage.beschreibung}</p>
            </div>
          ))}

          <Button variant="outline" className="w-full mt-4">
            <Plus className="w-4 h-4 mr-2" />
            Neue Vorlage erstellen
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
