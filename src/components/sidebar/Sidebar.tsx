'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Plus,
  Users,
  FileText,
  Settings,
  Trash2,
  CheckCircle2,
  MessageSquare,
  Clock,
  Sun,
  Moon
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

export interface DebatteHistorie {
  id: string;
  name: string;
  agentenAnzahl: number;
  runden: number;
  datum: string;
  uhrzeit: string;
  status: 'abgeschlossen' | 'laufend' | 'entwurf';
}

interface SidebarProps {
  onNeueDebatte: () => void;
  onAgentenProfile: () => void;
  onVorlagen: () => void;
  onEinstellungen: () => void;
  onDebatteAuswaehlen: (id: string) => void;
  onDebatteLoeschen: (id: string) => void;
  debatten: DebatteHistorie[];
  aktiveDebatteId?: string;
}

export function Sidebar({
  onNeueDebatte,
  onAgentenProfile,
  onVorlagen,
  onEinstellungen,
  onDebatteAuswaehlen,
  onDebatteLoeschen,
  debatten,
  aktiveDebatteId
}: SidebarProps) {
  const [hoveredDebatte, setHoveredDebatte] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirmDelete === id) {
      onDebatteLoeschen(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      // Reset after 3 seconds
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-card border-r border-border/50 flex flex-col z-50">
      {/* Logo / Title */}
      <div className="p-5 border-b border-border/30">
        <h1
          className="text-2xl tracking-tight gradient-text"
          style={{ fontFamily: "'Cutive Mono', monospace" }}
        >
          Daatica
        </h1>
      </div>

      {/* Navigation Buttons */}
      <div className="p-4 space-y-2">
        <Button
          onClick={onNeueDebatte}
          className="w-full justify-start gap-3 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4" />
          Neue Debatte
        </Button>

        <Button
          variant="ghost"
          onClick={onAgentenProfile}
          className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-secondary/50"
        >
          <Users className="w-4 h-4" />
          Persönlichkeiten
        </Button>

        <Button
          variant="ghost"
          onClick={onVorlagen}
          className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-secondary/50"
        >
          <FileText className="w-4 h-4" />
          Situationen
        </Button>

        <Button
          variant="ghost"
          onClick={onEinstellungen}
          className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-secondary/50"
        >
          <Settings className="w-4 h-4" />
          Einstellungen
        </Button>
      </div>

      <Separator className="bg-border/30" />

      {/* Debate History */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="px-4 py-3">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" />
            Debatten-Historie
          </h2>
        </div>

        <ScrollArea className="flex-1 px-2">
          <div className="space-y-1 pb-4">
            {debatten.map((debatte) => (
              <div
                key={debatte.id}
                onClick={() => onDebatteAuswaehlen(debatte.id)}
                onMouseEnter={() => setHoveredDebatte(debatte.id)}
                onMouseLeave={() => {
                  setHoveredDebatte(null);
                  if (confirmDelete !== debatte.id) setConfirmDelete(null);
                }}
                className={`
                  group relative p-3 rounded-xl cursor-pointer transition-all duration-200
                  ${aktiveDebatteId === debatte.id
                    ? 'bg-primary/10 border border-primary/30'
                    : 'hover:bg-secondary/50 border border-transparent'
                  }
                `}
              >
                {/* Debate Name */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-medium text-sm text-foreground truncate flex-1">
                    {debatte.name}
                  </h3>

                  {/* Delete Button - only show on hover */}
                  {(hoveredDebatte === debatte.id || confirmDelete === debatte.id) && (
                    <button
                      onClick={(e) => handleDelete(debatte.id, e)}
                      className={`
                        p-1 rounded-md transition-colors shrink-0
                        ${confirmDelete === debatte.id
                          ? 'bg-destructive text-destructive-foreground'
                          : 'text-muted-foreground hover:text-destructive hover:bg-destructive/10'
                        }
                      `}
                      title={confirmDelete === debatte.id ? 'Klicken zum Bestätigen' : 'Debatte löschen'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge
                    variant="outline"
                    className={`
                      text-xs px-1.5 py-0
                      ${debatte.status === 'abgeschlossen'
                        ? 'border-green-500/50 text-green-500'
                        : debatte.status === 'laufend'
                        ? 'border-amber-500/50 text-amber-500'
                        : 'border-muted-foreground/50 text-muted-foreground'
                      }
                    `}
                  >
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    {debatte.status === 'abgeschlossen' ? 'Abgeschlossen' :
                     debatte.status === 'laufend' ? 'Laufend' : 'Entwurf'}
                  </Badge>

                  <span className="text-xs text-muted-foreground">
                    {debatte.agentenAnzahl} Agenten
                  </span>

                  <span className="text-xs text-muted-foreground font-medium">
                    R{debatte.runden}
                  </span>
                </div>

                {/* Date/Time */}
                <div className="mt-1.5 text-xs text-muted-foreground/70">
                  {debatte.datum}, {debatte.uhrzeit}
                </div>
              </div>
            ))}

            {debatten.length === 0 && (
              <div className="text-center py-8 text-muted-foreground/60 text-sm">
                <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                Keine Debatten vorhanden
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Theme Toggle */}
      <div className="p-4 border-t border-border/30">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between p-3 rounded-xl bg-secondary/50 hover:bg-secondary/80 transition-all duration-300 group"
          aria-label={theme === 'dark' ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'}
        >
          <div className="flex items-center gap-3">
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            ) : (
              <Sun className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            )}
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              {theme === 'dark' ? 'Dunkler Modus' : 'Heller Modus'}
            </span>
          </div>
          <div
            className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
              theme === 'dark' ? 'bg-primary/30' : 'bg-primary'
            }`}
          >
            <div
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${
                theme === 'dark' ? 'left-0.5' : 'left-[calc(100%-1.375rem)]'
              }`}
            />
          </div>
        </button>
      </div>
    </aside>
  );
}
