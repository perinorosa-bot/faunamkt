/**
 * FAUNA · Design Tokens
 * Única fonte de verdade. Importado por:
 * - Componentes do editor (Next.js)
 * - Templates de card (Canvas API)
 * - Composições do Remotion (vídeo)
 *
 * Mantém consistência absoluta entre PNGs e MP4s.
 */

export const COLORS = {
  // Forest palette — botanical × cinematic
  forest:    '#1A3528',
  canopy:    '#1E2E20',
  basalt:    '#0F1A12',
  leaf:      '#3D4A1E',
  sage:      '#7A9E7E',
  mist:      '#A89070',
  cream:     '#EDE5D0',
  parchment: '#F5EFE0',
  ochre:     '#B5834A',
  prussian:  '#2E5FA3',
  terra:     '#C4522A',
  moonstone: '#F5F5F5',
} as const;

export const FONTS = {
  sans: 'Spathafold, -apple-system, BlinkMacSystemFont, sans-serif',
  mono: 'monospace',
} as const;

/**
 * Formatos suportados.
 * Todos os templates (PNG e MP4) renderizam nessas dimensões.
 */
export const FORMATS = {
  feed: {
    label: 'Feed Instagram',
    width: 1080,
    height: 1080,
    aspect: '1:1',
  },
  story: {
    label: 'Story / Reels',
    width: 1080,
    height: 1920,
    aspect: '9:16',
  },
  linkedin: {
    label: 'LinkedIn Feed',
    width: 1200,
    height: 627,
    aspect: '1.91:1',
  },
  tiktok: {
    label: 'TikTok',
    width: 1080,
    height: 1920,
    aspect: '9:16',
  },
} as const;

export type FormatKey = keyof typeof FORMATS;

/**
 * Estrutura de um post — usada tanto para cards quanto vídeos.
 * Quando type === 'video', backgroundUrl deve ser um vídeo (.mp4, .webm)
 */
export interface PostContent {
  type: 'card' | 'video';
  format: FormatKey;
  eyebrow?: string;        // "CONSERVAÇÃO QUE VOCÊ PODE VER"
  title: string;           // texto principal
  subtitle?: string;       // texto secundário opcional
  signature?: string;      // "fauna · @perfil" no canto inferior
  backgroundUrl?: string;  // imagem (card) ou vídeo (reels)
  backgroundOpacity?: number; // 0-100 — transparência do overlay sobre o fundo
  textColor?: keyof typeof COLORS;
  accentColor?: keyof typeof COLORS;
  // Para vídeo
  durationSeconds?: number; // padrão 15s
  textAnimation?: 'fade' | 'slide-up' | 'typewriter' | 'none';
}
