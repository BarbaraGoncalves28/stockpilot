import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { useAuth } from "../../../../src/auth/AuthContext";
import { useStockIntelligence } from "../../../../src/modules/stock-intelligence/hooks/useStockIntelligence";

import PeriodFilter from "../../../../src/modules/stock-intelligence/components/PeriodFilter";
import StockOverviewHero from "../../../../src/modules/stock-intelligence/components/StockOverviewHero";
import StockOverview from "../../../../src/modules/stock-intelligence/components/StockOverview";
import ProductsAtRisk from "../../../../src/modules/stock-intelligence/components/ProductsAtRisk";

import {
  formatNumber,
  getStockRiskColors,
  getStockRiskLabel,
} from "../../../../src/modules/stock-intelligence/utils/stockIntelligence.screen.utils";

import { colors } from "../../../../src/theme/colors";

export default function StockIntelligenceScreen() {
  const router = useRouter();
  const { accessToken } = useAuth();

  const {
    days,
    setDays,
    alerts,
    loading,
    refreshing,
    error,
    loadData,
    handleRefresh,
    summary,
    visibleItems,
  } = useStockIntelligence(accessToken);

  if (loading) {
    return (
      <View style={styles.stateContainer}>
        <Ionicons name="analytics-outline" size={32} color="#00E599" />
        <ActivityIndicator size="small" color="#00E599" />
        <Text style={styles.stateTitle}>
          Analisando o estoque...
        </Text>
        <Text style={styles.stateDescription}>
          Calculando consumo e níveis de risco.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#00E599"
          />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
            hitSlop={8}
          >
            <Ionicons name="arrow-back" size={25} color="#FFFFFF" />
          </Pressable>

          <View style={styles.headerContent}>
            <Text style={styles.title}>
              Estoque inteligente
            </Text>
            <Text style={styles.subtitle}>
              Entenda o consumo e antecipe riscos.
            </Text>
          </View>
        </View>

        {!error && (
          <>
            <PeriodFilter days={days} onChangePeriod={setDays} />

            <StockOverviewHero
              days={days}
              totalProducts={summary.totalProducts}
              alerts={summary.alerts}
              averageConsumption={formatNumber(
                String(summary.averageConsumption),
              )}
            />
          </>
        )}

        {error ? (
          <View style={styles.errorCard}>
            <Ionicons name="alert-circle" size={24} color={colors.danger} />
            <Text style={styles.errorTitle}>
              Não foi possível carregar
            </Text>
            <Text style={styles.errorDescription}>{error}</Text>

            <Pressable
              onPress={() => loadData()}
              style={styles.retryButton}
            >
              <Text style={styles.retryButtonText}>
                Tentar novamente
              </Text>
            </Pressable>
          </View>
        ) : (
          <>
            <StockOverview
              outOfStock={summary.outOfStock}
              critical={summary.critical}
              high={summary.high}
              medium={summary.medium}
            />

            <ProductsAtRisk
              items={visibleItems}
              alertCount={alerts.length}
              onSelectProduct={(productId) =>
                router.push(`/(tabs)/more/intelligence/${productId}`)
              }
              getRiskLabel={getStockRiskLabel}
              getRiskColors={getStockRiskColors}
              formatNumber={formatNumber}
            />
          </>
        )}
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
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 48,
  },
  header: {
    marginBottom: 24,
    alignItems: "flex-start",
  },
backButton: {
  width: 60,
  height: 60,
  borderRadius: 30,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#071827",
  borderWidth: 1,
  borderColor: "#123B50",
  marginBottom: 18,
},
  headerContent: {
    width: "100%",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 5,
  },
  subtitle: {
    color: "#8B9BB4",
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 19,
  },
  stateContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    backgroundColor: "#050B14",
  },
  stateTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  stateDescription: {
    color: "#8B9BB4",
    fontSize: 13,
  },
  errorCard: {
    marginTop: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#0D1520",
    borderWidth: 1,
    borderColor: "#1E2A3B",
    gap: 12,
  },
  errorTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  errorDescription: {
    color: "#8B9BB4",
    fontSize: 13,
  },
  retryButton: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#00E599",
  },
  retryButtonText: {
    color: "#050B14",
    fontWeight: "700",
  },
});



