/**
 * Paleta oficial do StockPilot — identidade "dark neon".
 *
 * Fonte da verdade: tailwind.config.js (dark / text / neon / glass).
 * As chaves antigas (brand, teal, amber, coral, neutral, surface...) foram
 * mantidas para compatibilidade, mas agora apontam para a identidade escura,
 * garantindo que todas as telas falem a mesma linguagem visual.
 */

const neon = {
  green: "#00E599",
  yellow: "#FFB800",
  red: "#FF3366",
  blue: "#00D1FF",
  purple: "#9D4EDD",
} as const;

const dark = {
  base: "#050B14",
  card: "#0D1520",
  cardHover: "#131D2C",
  input: "#0B131E",
  border: "#1E2A3B",
  borderStrong: "#2A3A50",
} as const;

export const colors = {
  neon,
  dark,

  glass: {
    green: "rgba(0, 229, 153, 0.1)",
    yellow: "rgba(255, 184, 0, 0.1)",
    red: "rgba(255, 51, 102, 0.1)",
    blue: "rgba(0, 209, 255, 0.1)",
    purple: "rgba(157, 78, 221, 0.12)",
  },

  // Cor de marca = verde neon (ações primárias, foco, destaques)
  brand: {
    50: "rgba(0, 229, 153, 0.1)",
    100: "rgba(0, 229, 153, 0.18)",
    200: "rgba(0, 229, 153, 0.32)",
    300: "#66F0C2",
    400: "#33EAAD",
    500: neon.green,
    600: neon.green,
    700: "#00C283",
    800: "#00A06C",
    900: "#007A52",
  },

  // Sucesso / entradas
  teal: {
    50: "rgba(0, 229, 153, 0.1)",
    100: "rgba(0, 229, 153, 0.22)",
    500: neon.green,
    600: neon.green,
    700: "#33EAAD",
  },

  // Atenção / estoque baixo
  amber: {
    50: "rgba(255, 184, 0, 0.1)",
    100: "rgba(255, 184, 0, 0.22)",
    500: neon.yellow,
    600: neon.yellow,
    700: "#FFC933",
  },

  // Crítico / saídas / sem estoque
  coral: {
    50: "rgba(255, 51, 102, 0.1)",
    100: "rgba(255, 51, 102, 0.28)",
    500: neon.red,
    600: neon.red,
    700: "#FF6B8F",
  },

  // Escala neutra invertida para o tema escuro
  neutral: {
    0: dark.card,
    50: dark.input,
    100: dark.cardHover,
    200: dark.border,
    300: dark.borderStrong,
    400: "#65758D",
    500: "#8B9BB4",
    600: "#A9B6C9",
    700: "#C9D3E1",
    800: "#E2E8F0",
    900: "#FFFFFF",
  },

  background: {
    light: dark.base,
    dark: dark.base,
  },

  surface: {
    light: dark.card,
    dark: dark.card,
  },

  text: {
    primary: "#FFFFFF",
    secondary: "#8B9BB4",
    muted: "#65758D",
    // Texto sobre fundos neon (botões primários)
    inverse: dark.base,
  },

  border: {
    light: dark.border,
    dark: dark.border,
  },

  success: neon.green,
  warning: neon.yellow,
  danger: neon.red,
  info: neon.blue,
} as const;
