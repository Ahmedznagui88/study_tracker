import type { CSSProperties } from 'react';

export const ACCENT_OPTIONS = ['#2b6f73', '#7a9471', '#c9784f'] as const;
export const DEFAULT_ACCENT: string = ACCENT_OPTIONS[0];

export const FONT_SANS = "'General Sans', system-ui, -apple-system, sans-serif";
export const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

export type ThemeVars = Record<string, string>;

export function computeThemeVars(dark: boolean, accentHex: string | undefined): ThemeVars {
  const accent = accentHex || DEFAULT_ACCENT;

  const base: ThemeVars = dark
    ? {
        '--bg': 'oklch(17% 0.008 250)',
        '--bg-soft': 'oklch(20% 0.009 250)',
        '--card': 'oklch(21.5% 0.009 250)',
        '--border': 'oklch(31% 0.01 250)',
        '--border-2': 'oklch(38% 0.012 250)',
        '--text': 'oklch(95% 0.004 250)',
        '--text-2': 'oklch(74% 0.01 250)',
        '--text-3': 'oklch(56% 0.01 250)',
        '--danger-tint': 'oklch(30% 0.05 25)',
        '--danger-tint-text': 'oklch(80% 0.1 25)',
        '--success': 'oklch(74% 0.11 150)',
        '--shadow-sm': '0 1px 2px rgba(0,0,0,0.35)',
        '--shadow-md': '0 14px 32px -10px rgba(0,0,0,0.5)',
        '--glass': 'rgba(38,42,46,0.55)',
        '--on-accent': 'oklch(15% 0.01 250)',
        '--accent': `color-mix(in oklch, ${accent} 65%, white)`,
        '--accent-strong': `color-mix(in oklch, ${accent} 80%, white)`,
        '--accent-tint': `color-mix(in oklch, ${accent} 30%, black)`,
        '--accent-tint-text': `color-mix(in oklch, ${accent} 60%, white)`,
      }
    : {
        '--bg': 'oklch(98% 0.004 240)',
        '--bg-soft': 'oklch(96% 0.005 240)',
        '--card': 'oklch(99.5% 0.002 240)',
        '--border': 'oklch(91% 0.005 250)',
        '--border-2': 'oklch(85% 0.006 250)',
        '--text': 'oklch(21% 0.01 250)',
        '--text-2': 'oklch(50% 0.012 250)',
        '--text-3': 'oklch(66% 0.01 250)',
        '--danger-tint': 'oklch(93% 0.04 25)',
        '--danger-tint-text': 'oklch(45% 0.15 25)',
        '--success': 'oklch(52% 0.1 150)',
        '--shadow-sm': '0 1px 2px rgba(20,20,25,0.05)',
        '--shadow-md': '0 14px 32px -12px rgba(20,20,25,0.18)',
        '--glass': 'rgba(255,255,255,0.6)',
        '--on-accent': '#ffffff',
        '--accent': accent,
        '--accent-strong': `color-mix(in oklch, ${accent} 85%, black)`,
        '--accent-tint': `color-mix(in oklch, ${accent} 12%, white)`,
        '--accent-tint-text': `color-mix(in oklch, ${accent} 65%, black)`,
      };

  base['--font-sans'] = FONT_SANS;
  base['--font-mono'] = FONT_MONO;
  return base;
}

export function themeVarsToStyle(vars: ThemeVars): CSSProperties {
  return vars as CSSProperties;
}
