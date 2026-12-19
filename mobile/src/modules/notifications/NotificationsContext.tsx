import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { useAuth } from "../../auth/AuthContext";
import { getStockIntelligenceAlerts } from "../stock-intelligence/stockIntelligenceService";
import { getStockMovements } from "../stock-movements/stockMovementService";
import {
  alertToNotification,
  movementToNotification,
  type AppNotification,
} from "./notifications.utils";

const REFRESH_INTERVAL = 90_000;

type NotificationsContextData = {
  notifications: AppNotification[];
  unreadCount: number;
  loading: boolean;
  error: string;
  isRead: (id: string) => boolean;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  refresh: () => Promise<void>;
};

const NotificationsContext = createContext<NotificationsContextData | null>(
  null,
);

/**
 * Central de notificações montada a partir dos alertas da inteligência de
 * estoque e das movimentações recentes. O estado "lida" fica em memória
 * durante a sessão.
 */
export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { accessToken, user } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(() => new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const tokenRef = useRef(accessToken);
  tokenRef.current = accessToken;

  const refresh = useCallback(async () => {
    const token = tokenRef.current;
    if (!token) return;

    try {
      setLoading(true);
      setError("");

      const [alerts, movements] = await Promise.all([
        getStockIntelligenceAlerts(token, 30),
        getStockMovements(token, { page: 1, pageSize: 15 }),
      ]);

      if (tokenRef.current !== token) return;

      setNotifications([
        ...alerts.map(alertToNotification),
        ...movements.items.map(movementToNotification),
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível carregar as notificações.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Nova sessão (ou logout): zera a lista e o estado de leitura.
  useEffect(() => {
    setNotifications([]);
    setReadIds(new Set());
    setError("");

    if (!accessToken) return;

    refresh();
    const interval = setInterval(refresh, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [user?.id, Boolean(accessToken)]);

  const isRead = useCallback((id: string) => readIds.has(id), [readIds]);

  const markAsRead = useCallback((id: string) => {
    setReadIds((current) => {
      if (current.has(id)) return current;
      const next = new Set(current);
      next.add(id);
      return next;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    setReadIds((current) => {
      const next = new Set(current);
      notifications.forEach((item) => next.add(item.id));
      return next;
    });
  }, [notifications]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !readIds.has(item.id)).length,
    [notifications, readIds],
  );

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      loading,
      error,
      isRead,
      markAsRead,
      markAllAsRead,
      refresh,
    }),
    [
      notifications,
      unreadCount,
      loading,
      error,
      isRead,
      markAsRead,
      markAllAsRead,
      refresh,
    ],
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);

  if (!context) {
    throw new Error(
      "useNotifications must be used inside NotificationsProvider.",
    );
  }

  return context;
}
