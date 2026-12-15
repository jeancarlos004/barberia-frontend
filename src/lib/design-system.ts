/**
 * BARBERÍA YESIT 2.0 - Sistema de diseño
 * Constantes y utilidades para la identidad visual premium
 */

// Rutas de imágenes
export const IMAGES = {
  backgrounds: {
    authMobile: '/backgrounds/01-auth-background.webp',
    authDesktop: '/backgrounds/02-auth-background-desktop.webp',
    user: '/backgrounds/03-user-background.webp',
    admin: '/backgrounds/04-admin-background.webp',
  },
  banners: {
    hero: '/banners/05-hero-barbershop.webp',
    booking: '/banners/06-booking-banner.webp',
  },
  services: {
    corteClasico: '/services/07-corte-clasico.webp',
    barba: '/services/08-barba.webp',
    corteBarba: '/services/09-corte-barba.webp',
    cortePremium: '/services/10-corte-premium.webp',
  },
  decor: {
    barberpole: '/decor/11-decor-barberpole.webp',
    tools: '/decor/12-decor-tools.webp',
  },
} as const;

// Tamaños de breakpoints responsive
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// Espaciado consistente
export const SPACING = {
  xs: '0.5rem',
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '3rem',
  '2xl': '4rem',
} as const;

// Transiciones
export const TRANSITIONS = {
  default: 'all 200ms ease-in-out',
  slow: 'all 300ms ease-in-out',
  fast: 'all 150ms ease-in-out',
} as const;

// Sombras premium
export const SHADOWS = {
  gold: '0 12px 32px -14px oklch(0.75 0.12 85 / 0.55)',
  elite: '0 24px 60px -24px oklch(0 0 0 / 0.85)',
  card: '0 4px 12px -4px oklch(0 0 0 / 0.5)',
  glow: '0 0 20px oklch(0.75 0.12 85 / 0.3)',
} as const;

// Gradientes
export const GRADIENTS = {
  gold: 'linear-gradient(100deg, oklch(0.88 0.09 88), oklch(0.72 0.12 78))',
  goldButton: 'linear-gradient(135deg, oklch(0.75 0.12 85), oklch(0.82 0.14 88))',
  elite: 'linear-gradient(145deg, oklch(0.22 0.012 62) 0%, oklch(0.18 0.01 60) 100%)',
  glass: 'linear-gradient(180deg, oklch(0.15 0.006 60 / 0.8), oklch(0.12 0.005 60 / 0.9))',
} as const;
