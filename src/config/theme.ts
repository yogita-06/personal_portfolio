/**
 * Centralized Design System & Animation Tokens
 * Concept: The Future of Intelligent Business (Dark Violet / Cool Blue / Metallic Silver)
 */
export const themeTokens = {
  colors: {
    bgPrimary: "#050508",
    bgSecondary: "#0A0B12",
    surfaceElevated: "#11121B",
    accentPrimary: "#8B5CF6",
    accentPrimarySolid: "#6D28D9", // WCAG AA >= 4.5:1 with #F5F5F7 text
    accentSecondary: "#6366F1",
    accentSupporting: "#67E8F9",
    textPrimary: "#F5F5F7",
    textSecondary: "#A1A1AA",
    borderSubtle: "rgba(255, 255, 255, 0.08)",
  },
  layout: {
    maxWidth: "1440px",
  },
  motion: {
    easeOutExpo: [0.16, 1, 0.3, 1] as const,
    springGentle: { stiffness: 180, damping: 24, mass: 1 } as const,
    heroSplitDelayMs: 28,
    heroSplitDuration: 0.75,
    rotatingIntervalMs: 2600,
    bentoSpotlightRadius: 300,
    tiltMaxDeg: 6.5, // Restrained 5-8 deg tilt
  },
  three: {
    maxDprDesktop: 1.75,
    maxDprMobile: 1.25,
    coreNodeColor: "#8B5CF6",
    secondaryNodeColor: "#67E8F9",
    silverHighlight: "#CBD5E1",
  },
} as const;
