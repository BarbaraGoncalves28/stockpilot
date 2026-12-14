import { useCallback, useEffect, useState } from "react";

import { getProductStockIntelligence } from "../stockIntelligenceService";
import type { StockIntelligenceItem } from "../stockIntelligence.types";

export function useProductStockIntelligence(
  accessToken: string | null | undefined,
  productId: string | undefined,
) {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<StockIntelligenceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!accessToken || !productId) {
      setData(null);
      setLoading(false);
      return;
    }

    const parsedProductId = Number(productId);

    if (!Number.isInteger(parsedProductId) || parsedProductId <= 0) {
      setData(null);
      setError("Identificador de produto inválido.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await getProductStockIntelligence(
        accessToken,
        parsedProductId,
        days,
      );

      setData(result);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Não foi possível carregar a inteligência do produto.",
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken, productId, days]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    days,
    setDays,
    data,
    loading,
    error,
    loadData,
  };
}
