import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getStockIntelligence,
  getStockIntelligenceAlerts,
} from "../stockIntelligenceService";
import type {
  StockAlertItem,
  StockIntelligenceItem,
  StockRiskLevel,
} from "../stockIntelligence.types";

export function useStockIntelligence(accessToken: string | null | undefined) {
  const [days, setDays] = useState(30);
  const [items, setItems] = useState<StockIntelligenceItem[]>([]);
  const [alerts, setAlerts] = useState<StockAlertItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async (showLoading = true) => {
    if (!accessToken) return;

    if (showLoading) setLoading(true);
    setError(null);

    try {
      const [intelligenceData, alertsData] = await Promise.all([
        getStockIntelligence(accessToken, days),
        getStockIntelligenceAlerts(accessToken, days),
      ]);
      setItems(intelligenceData);
      setAlerts(alertsData);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Não foi possível carregar os dados.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [accessToken, days]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadData(false);
  }, [loadData]);

  const summary = useMemo(() => {
    const count = (risk: StockRiskLevel) =>
      items.filter((item) => item.risk_level === risk).length;

    const withConsumption = items.filter(
      (item) => Number(item.average_daily_consumption) > 0,
    );

    const averageConsumption = withConsumption.length
      ? withConsumption.reduce(
          (total, item) => total + Number(item.average_daily_consumption),
          0,
        ) / withConsumption.length
      : 0;

    return {
      totalProducts: items.length,
      alerts: alerts.length,
      outOfStock: count("OUT_OF_STOCK"),
      critical: count("CRITICAL"),
      high: count("HIGH"),
      medium: count("MEDIUM"),
      averageConsumption,
    };
  }, [items, alerts]);

  const visibleItems = useMemo(() => {
    const riskOrder: Record<StockRiskLevel, number> = {
      OUT_OF_STOCK: 0,
      CRITICAL: 1,
      HIGH: 2,
      MEDIUM: 3,
      LOW: 4,
      NO_DATA: 5,
    };

    return [...items]
      .filter((item) => item.risk_level !== "LOW")
      .sort((a, b) => riskOrder[a.risk_level] - riskOrder[b.risk_level])
      .slice(0, 8);
  }, [items]);

  return {
    days,
    setDays,
    items,
    alerts,
    loading,
    refreshing,
    error,
    loadData,
    handleRefresh,
    summary,
    visibleItems,
  };
}
