import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useAuth } from "../../../../src/auth/AuthContext";
import { ProductIntelligenceHeader } from "../../../../src/modules/stock-intelligence/components/ProductIntelligenceHeader";
import { ProductRiskCard } from "../../../../src/modules/stock-intelligence/components/ProductRiskCard";
import { ProductPeriodFilter } from "../../../../src/modules/stock-intelligence/components/ProductPeriodFilter";
import { ProductMetricsGrid } from "../../../../src/modules/stock-intelligence/components/ProductMetricsGrid";
import { StockLevelCard } from "../../../../src/modules/stock-intelligence/components/StockLevelCard";
import { ProductInsightCard } from "../../../../src/modules/stock-intelligence/components/ProductInsightCard";
import { useProductStockIntelligence } from "../../../../src/modules/stock-intelligence/hooks/useProductStockIntelligence";
import { formatProductIntelligenceNumber } from "../../../../src/modules/stock-intelligence/utils/productIntelligence.utils";

export default function StockIntelligenceProductScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { accessToken } = useAuth();

  const {
    days,
    setDays,
    data,
    loading,
    error,
    loadData,
  } = useProductStockIntelligence(accessToken, id);

  if (loading) {
    return (
      <View style={styles.stateContainer}>
        <View style={styles.stateIcon}>
          <Ionicons
            name="analytics-outline"
            size={28}
            color="#00E599"
          />
        </View>

        <ActivityIndicator size="small" color="#00E599" />

        <Text style={styles.stateTitle}>
          Analisando produto...
        </Text>

        <Text style={styles.stateDescription}>
          Calculando consumo e previsão de estoque.
        </Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.stateContainer}>
        <View style={styles.errorIcon}>
          <Ionicons
            name="alert-circle-outline"
            size={32}
            color="#FF5C6C"
          />
        </View>

        <Text style={styles.stateTitle}>
          Não foi possível carregar
        </Text>

        <Text style={styles.stateDescription}>
          {error ?? "Produto não encontrado."}
        </Text>

        <Pressable
          onPress={loadData}
          style={styles.retryButton}
        >
          <Text style={styles.retryButtonText}>
            Tentar novamente
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.back()}
          style={styles.backTextButton}
        >
          <Text style={styles.backTextButtonText}>
            Voltar
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <ProductIntelligenceHeader
          productName={data.product_name}
          sku={data.sku}
          onBack={() => router.back()}
        />

        <ProductRiskCard riskLevel={data.risk_level} />

        <ProductPeriodFilter
          days={days}
          onChangePeriod={setDays}
        />

        <ProductMetricsGrid
          currentStock={formatProductIntelligenceNumber(
            data.current_stock,
          )}
          minStock={formatProductIntelligenceNumber(
            data.min_stock,
          )}
          dailyConsumption={formatProductIntelligenceNumber(
            data.average_daily_consumption,
          )}
          estimatedDays={
            data.estimated_days_until_min_stock === null
              ? "—"
              : `${formatProductIntelligenceNumber(
                  data.estimated_days_until_min_stock,
                )} dias`
          }
        />

        <StockLevelCard
          currentStock={data.current_stock}
          minStock={data.min_stock}
        />

        <ProductInsightCard
          dailyConsumption={data.average_daily_consumption}
          estimatedDays={data.estimated_days_until_min_stock}
          period={days}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050B14",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 48,
  },
  stateContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#050B14",
    paddingHorizontal: 28,
  },
  stateIcon: {
    width: 58,
    height: 58,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,229,153,0.10)",
    borderWidth: 1,
    borderColor: "rgba(0,229,153,0.20)",
    marginBottom: 20,
  },
  errorIcon: {
    width: 66,
    height: 66,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,92,108,0.10)",
    borderWidth: 1,
    borderColor: "rgba(255,92,108,0.25)",
    marginBottom: 18,
  },
  stateTitle: {
    marginTop: 18,
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
    textAlign: "center",
  },
  stateDescription: {
    marginTop: 8,
    fontSize: 12,
    lineHeight: 19,
    color: "#8B9BB4",
    textAlign: "center",
  },
  retryButton: {
    marginTop: 24,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: "#00E599",
  },
  retryButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#050B14",
  },
  backTextButton: {
    marginTop: 12,
    padding: 10,
  },
  backTextButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#8B9BB4",
  },
});
