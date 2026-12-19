import type { StockAlertItem } from "../stock-intelligence/stockIntelligence.types";
import type { StockMovement } from "../stock-movements/stockMovement.types";

export type NotificationKind =
  | "critical"
  | "warning"
  | "info"
  | "entry"
  | "exit"
  | "adjustment";

export type NotificationCategory = "alert" | "movement";

export type AppNotification = {
  id: string;
  category: NotificationCategory;
  kind: NotificationKind;
  title: string;
  description: string;
  createdAt: string | null;
  href: string;
};

function formatQuantity(value: string) {
  return Number(value).toLocaleString("pt-BR", {
    maximumFractionDigits: 3,
  });
}

function alertKind(level: StockAlertItem["risk_level"]): NotificationKind {
  if (level === "OUT_OF_STOCK" || level === "CRITICAL") return "critical";
  if (level === "HIGH") return "warning";
  return "info";
}

function alertTitle(alert: StockAlertItem) {
  switch (alert.risk_level) {
    case "OUT_OF_STOCK":
      return `Sem estoque: ${alert.product_name}`;
    case "CRITICAL":
      return `Estoque crítico: ${alert.product_name}`;
    case "HIGH":
      return `Estoque baixo: ${alert.product_name}`;
    default:
      return `Atenção ao estoque: ${alert.product_name}`;
  }
}

export function alertToNotification(alert: StockAlertItem): AppNotification {
  return {
    // O nível entra no id: se o risco mudar, o alerta volta como não lido.
    id: `alert-${alert.product_id}-${alert.risk_level}`,
    category: "alert",
    kind: alertKind(alert.risk_level),
    title: alertTitle(alert),
    description: alert.message,
    createdAt: alert.last_movement_at,
    href: `/(tabs)/more/intelligence/${alert.product_id}`,
  };
}

export function movementToNotification(
  movement: StockMovement,
): AppNotification {
  const quantity = formatQuantity(movement.quantity);
  const reason = movement.reason ? ` · ${movement.reason}` : "";

  const config = {
    IN: {
      kind: "entry" as const,
      title: `Entrada registrada: ${movement.product_name}`,
      description: `+${quantity} unidades${reason}`,
    },
    OUT: {
      kind: "exit" as const,
      title: `Saída registrada: ${movement.product_name}`,
      description: `-${quantity} unidades${reason}`,
    },
    ADJUSTMENT: {
      kind: "adjustment" as const,
      title: `Ajuste de estoque: ${movement.product_name}`,
      description: `Estoque ajustado para ${formatQuantity(movement.new_stock)}${reason}`,
    },
  }[movement.movement_type];

  return {
    id: `movement-${movement.id}`,
    category: "movement",
    kind: config.kind,
    title: config.title,
    description: config.description,
    createdAt: movement.created_at,
    href: `/(tabs)/products/${movement.product_id}`,
  };
}

export function formatRelativeTime(value: string | null, now = new Date()) {
  if (!value) return "Agora";

  // A API devolve datas UTC sem fuso; trata como UTC.
  const normalized = /[zZ]|[+-]\d{2}:?\d{2}$/.test(value) ? value : `${value}Z`;
  const date = new Date(normalized);

  if (Number.isNaN(date.getTime())) return "";

  const seconds = Math.max(0, Math.round((now.getTime() - date.getTime()) / 1000));

  if (seconds < 60) return "Agora";

  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `há ${minutes} min`;

  const hours = Math.round(minutes / 60);
  if (hours < 24) return `há ${hours} h`;

  const days = Math.round(hours / 24);
  if (days === 1) return "Ontem";
  if (days < 7) return `há ${days} dias`;

  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}
