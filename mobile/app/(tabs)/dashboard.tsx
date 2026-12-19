import { useEffect } from "react";
import {
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";

import { useAuth } from "../../src/auth/AuthContext";
import { colors } from "../../src/theme/colors";
import {
  BrandLoader,
  FadeIn,
  PressableScale,
} from "../../src/components/motion";

import { useDashboard } from "../../src/modules/dashboard/hooks/useDashboard";
import { useDashboardMovements } from "../../src/modules/dashboard/hooks/useDashboardMovements";
import { styles } from "../../src/modules/dashboard/dashboard.styles";

import { DashboardGreeting } from "../../src/modules/dashboard/components/DashboardGreeting";
import { DashboardStats } from "../../src/modules/dashboard/components/DashboardStats";
import { StockFlow } from "../../src/modules/dashboard/components/StockFlow";
import { MovementChart } from "../../src/modules/dashboard/components/MovementChart";
import { IntelligenceAlerts } from "../../src/modules/stock-intelligence/components/IntelligenceAlerts";

export default function DashboardScreen() {
  const { user, accessToken } = useAuth();

  const {
    summary,
    alerts,
    loading,
    refreshing,
    error,
    selectedPeriod,
    periodLoading,
    loadDashboard,
    handlePeriodChange,
  } = useDashboard(accessToken);

  const {
    chartData,
    selectedPeriod: movementPeriod,
    periodMenuOpen,
    loading: movementsLoading,
    error: movementsError,
    handlePeriodChange: handleMovementPeriodChange,
    togglePeriodMenu,
  } = useDashboardMovements(accessToken);

  useEffect(() => {
    if (!accessToken) {
      router.replace("/");
    }
  }, [accessToken]);

  if (!accessToken || !user) {
    return <BrandLoader />;
  }

  if (loading && !summary) {
    return (
      <BrandLoader
        title="Carregando dashboard"
        description="Buscando os dados mais recentes do seu estoque."
      />
    );
  }

  if (error && !summary) {
    return (
      <FadeIn from="scale" style={styles.centered}>
        <View style={styles.errorIcon}>
          <Text style={styles.errorIconText}>!</Text>
        </View>

        <Text style={styles.errorTitle}>
          Não foi possível carregar
        </Text>

        <Text style={styles.errorDescription}>{error}</Text>

        <PressableScale
          onPress={() => loadDashboard()}
          style={styles.retryButton}
        >
          <Text style={styles.retryButtonText}>
            Tentar novamente
          </Text>
        </PressableScale>
      </FadeIn>
    );
  }

  if (!summary) return null;

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadDashboard(true)}
            tintColor={colors.brand[500]}
          />
        }
      >
        <DashboardGreeting name={user.name} />

        {error ? (
          <View style={styles.inlineError}>
            <Text style={styles.inlineErrorText}>{error}</Text>

            <TouchableOpacity
              onPress={() => loadDashboard()}
              activeOpacity={0.7}
            >
              <Text style={styles.inlineErrorAction}>
                Tentar novamente
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <DashboardStats summary={summary} />

        <FadeIn index={5} delay={120} style={styles.section}>
          <View style={styles.intelligenceCard}>
            <IntelligenceAlerts
              alerts={alerts}
              onViewAll={() =>
                router.push("/(tabs)/more/intelligence")
              }
              onSelectAlert={(productId) =>
                router.push(`/(tabs)/more/intelligence/${productId}`)
              }
            />
          </View>
        </FadeIn>

        <FadeIn index={6} delay={120}>
          <StockFlow
            summary={summary}
            selectedPeriod={selectedPeriod}
            periodLoading={periodLoading}
            onPeriodChange={handlePeriodChange}
          />
        </FadeIn>

        <FadeIn index={7} delay={120} style={styles.section}>
          <MovementChart
            data={chartData}
            loading={movementsLoading}
            error={movementsError}
            selectedPeriod={movementPeriod}
            menuOpen={periodMenuOpen}
            onToggleMenu={togglePeriodMenu}
            onSelectPeriod={handleMovementPeriodChange}
          />
        </FadeIn>

        <View style={styles.footerSpace} />
      </ScrollView>
    </View>
  );
}

