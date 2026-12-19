import { Easing } from "react-native";

/**
 * Tokens de movimento do StockPilot.
 * Durações curtas e curvas suaves: transmitem fluidez sem atrasar o uso.
 */
export const motion = {
  duration: {
    fast: 160,
    base: 260,
    slow: 420,
    entrance: 520,
    counter: 900,
  },

  stagger: 70,

  easing: {
    // Saída suave, ideal para entradas de elementos
    out: Easing.bezier(0.16, 1, 0.3, 1),
    // Movimento padrão
    standard: Easing.bezier(0.4, 0, 0.2, 1),
    inOut: Easing.inOut(Easing.quad),
  },

  spring: {
    press: { speed: 40, bounciness: 0 },
    release: { speed: 22, bounciness: 8 },
    gentle: { speed: 14, bounciness: 6 },
  },
} as const;
