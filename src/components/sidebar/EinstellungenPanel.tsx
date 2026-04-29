'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { X, Settings, Save, RotateCcw, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

interface EinstellungenPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface Einstellungen {
  uiSprache: 'de' | 'en';
  debattenSprache: 'de' | 'en';
  datumsFormat: 'auto' | 'eu' | 'us' | 'iso';
  standardRundenanzahl: number;
  anrede: 'formell' | 'privat';
}

const DEFAULT_EINSTELLUNGEN: Einstellungen = {
  uiSprache: 'de',
  debattenSprache: 'de',
  datumsFormat: 'auto',
  standardRundenanzahl: 4,
  anrede: 'formell'
};

export function EinstellungenPanel({ isOpen, onClose }: EinstellungenPanelProps) {
  const [einstellungen, setEinstellungen] = useState<Einstellungen>(DEFAULT_EINSTELLUNGEN);
  const { theme, setTheme } = useTheme();

  if (!isOpen) return null;

  const handleSave = () => {
    // Save to localStorage or backend
    localStorage.setItem('daatica-einstellungen', JSON.stringify(einstellungen));
    onClose();
  };

  const handleReset = () => {
    setEinstellungen(DEFAULT_EINSTELLUNGEN);
  };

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
              <Settings className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle>Einstellungen</CardTitle>
              <CardDescription>Konfigurieren Sie Ihre Präferenzen</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Theme Toggle */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">
              ERSCHEINUNGSBILD
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setTheme('light')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  theme === 'light'
                    ? 'bg-primary text-primary-foreground border-primary shadow-md'
                    : 'bg-secondary/50 text-muted-foreground border-border/50 hover:border-primary/30 hover:text-foreground'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span className="text-sm font-medium">Hell</span>
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  theme === 'dark'
                    ? 'bg-primary text-primary-foreground border-primary shadow-md'
                    : 'bg-secondary/50 text-muted-foreground border-border/50 hover:border-primary/30 hover:text-foreground'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span className="text-sm font-medium">Dunkel</span>
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              Wählen Sie Ihr bevorzugtes Farbschema für die Benutzeroberfläche.
            </p>
          </div>

          <Separator className="bg-border/30" />

          {/* UI Language */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              STANDARD-UI-SPRACHE
            </label>
            <Select
              value={einstellungen.uiSprache}
              onValueChange={(v) => setEinstellungen({...einstellungen, uiSprache: v as 'de' | 'en'})}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="de">Deutsch (de)</SelectItem>
                <SelectItem value="en">Englisch (en)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator className="bg-border/30" />

          {/* Debate Language */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              STANDARD-DEBATTENSPRACHE
            </label>
            <Select
              value={einstellungen.debattenSprache}
              onValueChange={(v) => setEinstellungen({...einstellungen, debattenSprache: v as 'de' | 'en'})}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="de">Deutsch (de)</SelectItem>
                <SelectItem value="en">Englisch (en)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator className="bg-border/30" />

          {/* Date Format */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              DATUMSFORMAT
            </label>
            <Select
              value={einstellungen.datumsFormat}
              onValueChange={(v) => setEinstellungen({...einstellungen, datumsFormat: v as 'auto' | 'eu' | 'us' | 'iso'})}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">auto</SelectItem>
                <SelectItem value="eu">eu (DD.MM.YYYY)</SelectItem>
                <SelectItem value="us">us (MM/DD/YYYY)</SelectItem>
                <SelectItem value="iso">iso (YYYY-MM-DD)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator className="bg-border/30" />

          {/* Default Rounds */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              STANDARD-RUNDENANZAHL
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={einstellungen.standardRundenanzahl}
              onChange={(e) => setEinstellungen({
                ...einstellungen,
                standardRundenanzahl: Math.max(1, Math.min(10, parseInt(e.target.value) || 4))
              })}
              className="w-full px-4 py-2 rounded-xl bg-input border border-border/50 focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all text-foreground"
            />
            <p className="text-xs text-muted-foreground">
              Standard-Obergrenze für die Rundenzahl neuer Debatten (harte Grenze).
            </p>
          </div>

          <Separator className="bg-border/30" />

          {/* Address Form */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              STANDARD-ANREDE
            </label>
            <Select
              value={einstellungen.anrede}
              onValueChange={(v) => setEinstellungen({...einstellungen, anrede: v as 'formell' | 'privat'})}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="formell">formell (Sie)</SelectItem>
                <SelectItem value="privat">privat (Du)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Formell (Sie) oder privat (Du) für die Debattenteilnehmer.
            </p>
          </div>

          <Separator className="bg-border/30" />

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              onClick={handleSave}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Save className="w-4 h-4 mr-2" />
              Änderungen speichern
            </Button>
            <Button
              variant="outline"
              onClick={handleReset}
              className="flex-1"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Zurücksetzen
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
