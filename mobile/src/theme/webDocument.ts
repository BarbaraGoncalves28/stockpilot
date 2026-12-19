import { Platform } from "react-native";

import { colors } from "./colors";

const STYLE_ID = "stockpilot-web-document";

/**
 * Ajustes do documento HTML na versão web (no-op no iOS/Android).
 *
 * - minimum-scale=1 impede que o navegador "afaste o zoom" quando algum
 *   elemento passa da largura da tela. Sem isso a janela fica maior que a
 *   tela, os modais são dimensionados errado e aparecem áreas brancas.
 * - Fundo escuro em html/body/#root: nunca aparece branco por trás do app,
 *   nem no "elástico" de rolagem.
 * - Remove o contorno padrão do navegador nos campos, que já destacam o
 *   foco com a borda neon.
 */
export function setupWebDocument() {
  if (Platform.OS !== "web" || typeof document === "undefined") return;

  let viewport = document.querySelector<HTMLMetaElement>(
    'meta[name="viewport"]',
  );

  if (!viewport) {
    viewport = document.createElement("meta");
    viewport.name = "viewport";
    document.head.appendChild(viewport);
  }

  viewport.content =
    "width=device-width, initial-scale=1, minimum-scale=1, viewport-fit=cover";

  let themeColor = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );

  if (!themeColor) {
    themeColor = document.createElement("meta");
    themeColor.name = "theme-color";
    document.head.appendChild(themeColor);
  }

  themeColor.content = colors.dark.base;

  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    html, body, #root {
      background-color: ${colors.dark.base};
      overflow: hidden;
      overscroll-behavior: none;
    }

    body {
      color-scheme: dark;
    }

    /* Os campos do app já têm um estado de foco próprio (borda neon). */
    input:focus,
    textarea:focus {
      outline: none;
    }
  `;

  document.head.appendChild(style);
}
