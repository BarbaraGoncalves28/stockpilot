import type { StockRiskLevel } from "../stockIntelligence.types";

export function formatProductIntelligenceNumber(
  value: string | number | null,
  decimals = 1,
): string {
  if (value === null) return "—";

  const number = Number(value);

  if (!Number.isFinite(number)) return "—";

  return number.toLocaleString("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function getProductRiskLabel(risk: StockRiskLevel): string {
  switch (risk) {
    case "OUT_OF_STOCK":
      return "Sem estoque";
    case "CRITICAL":
      return "Crítico";
    case "HIGH":
      return "Alto risco";
    case "MEDIUM":
      return "Médio risco";
    case "LOW":
      return "Baixo risco";
    case "NO_DATA":
      return "Sem dados";
  }
}

export function getProductRiskDescription(risk: StockRiskLevel): string {
  switch (risk) {
    case "OUT_OF_STOCK":
      return "O produto está sem estoque disponível.";
    case "CRITICAL":
      return "O estoque atual está no nível mínimo ou abaixo dele.";
    case "HIGH":
      return "A estimativa indica que o estoque pode atingir o mínimo em até 7 dias.";
    case "MEDIUM":
      return "A estimativa indica que o estoque pode atingir o mínimo em até 30 dias.";
    case "LOW":
      return "O estoque está em uma situação confortável considerando o consumo atual.";
    case "NO_DATA":
      return "Ainda não há consumo suficiente para estimar o tempo até o estoque mínimo.";
  }
}

export function getProductStockPercentage(
  currentStock: string,
  minStock: string,
): number {
  const current = Number(currentStock);
  const minimum = Number(minStock);

  if (!Number.isFinite(current) || !Number.isFinite(minimum) || minimum <= 0) {
    return 100;
  }

  return Math.min((current / minimum) * 100, 200);
}
