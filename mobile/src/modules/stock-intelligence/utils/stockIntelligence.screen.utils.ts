import { colors } from "../../../theme/colors";
import type { StockRiskLevel } from "../stockIntelligence.types";

export function formatNumber(value: string | null, decimals = 1) {
  if (value === null) return "—";

  const number = Number(value);

  if (!Number.isFinite(number)) return "—";

  return number.toLocaleString("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function getStockRiskLabel(risk: StockRiskLevel) {
  switch (risk) {
    case "OUT_OF_STOCK":
      return "Sem estoque";
    case "CRITICAL":
      return "Crítico";
    case "HIGH":
      return "Alto";
    case "MEDIUM":
      return "Médio";
    case "LOW":
      return "Baixo";
    case "NO_DATA":
      return "Sem dados";
  }
}

export function getStockRiskColors(risk: StockRiskLevel) {
  switch (risk) {
    case "OUT_OF_STOCK":
      return {
        background: colors.coral[50],
        text: colors.coral[700],
        icon: "close-circle" as const,
      };
    case "CRITICAL":
      return {
        background: colors.coral[50],
        text: colors.coral[700],
        icon: "alert-circle" as const,
      };
    case "HIGH":
      return {
        background: colors.amber[50],
        text: colors.amber[700],
        icon: "warning" as const,
      };
    case "MEDIUM":
      return {
        background: colors.amber[50],
        text: colors.amber[700],
        icon: "time" as const,
      };
    case "LOW":
      return {
        background: colors.teal[50],
        text: colors.teal[700],
        icon: "checkmark-circle" as const,
      };
    case "NO_DATA":
      return {
        background: colors.neutral[100],
        text: colors.neutral[600],
        icon: "remove-circle-outline" as const,
      };
  }
}
