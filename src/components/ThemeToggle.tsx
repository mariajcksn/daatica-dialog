'use client';

import { useTheme } from './ThemeProvider';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  variant?: 'default' | 'compact' | 'minimal';
  className?: string;
}

export function ThemeToggle({ variant = 'default', className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  if (variant === 'minimal') {
    return (
      <button
        onClick={toggleTheme}
        className={`p-2 rounded-lg hover:bg-secondary/50 transition-colors ${className}`}
        aria-label={isDark ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'}
      >
        {isDark ? (
          <Sun className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
        ) : (
          <Moon className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
        )}
      </button>
    );
  }

  if (variant === 'compact') {
    return (
      <button
        onClick={toggleTheme}
        className={`relative w-14 h-7 rounded-full bg-secondary/80 border border-border/50 transition-all duration-300 hover:border-primary/30 ${className}`}
        aria-label={isDark ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'}
      >
        <div
          className={`absolute top-0.5 w-6 h-6 rounded-full bg-primary shadow-lg flex items-center justify-center transition-all duration-300 ${
            isDark ? 'left-0.5' : 'left-[calc(100%-1.625rem)]'
          }`}
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-primary-foreground" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-primary-foreground" />
          )}
        </div>
      </button>
    );
  }

  // Default variant - elegant pill toggle
  return (
    <div className={`inline-flex items-center gap-1 p-1 rounded-full bg-secondary/60 border border-border/40 backdrop-blur-sm ${className}`}>
      <button
        onClick={() => !isDark && toggleTheme()}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
          isDark
            ? 'bg-primary text-primary-foreground shadow-md'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        aria-label="Dunkler Modus"
      >
        <Moon className="w-4 h-4" />
        <span className="hidden sm:inline">Dunkel</span>
      </button>
      <button
        onClick={() => isDark && toggleTheme()}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
          !isDark
            ? 'bg-primary text-primary-foreground shadow-md'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        aria-label="Heller Modus"
      >
        <Sun className="w-4 h-4" />
        <span className="hidden sm:inline">Hell</span>
      </button>
    </div>
  );
}
