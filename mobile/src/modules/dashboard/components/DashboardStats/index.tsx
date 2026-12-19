import { router } from "expo-router";
import { View } from "react-native";

import { FadeIn } from "../../../../components/motion";
import type { DashboardSummary } from "../../dashboard.types";
import { DashboardStatCard } from "../DashboardStatCard";
import { styles } from "./DashboardStats.styles";

type DashboardStatsProps = {
  summary: DashboardSummary;
};

export function DashboardStats({
  summary,
}: DashboardStatsProps) {
  const cards = [
    {
      label: "Produtos",
      value: summary.total_products,
      trend: summary.monthly_products,
      periodLabel: "este mês",
      icon: "cube-outline",
      accent: "green",
      href: "/(tabs)/products",
    },
    {
      label: "Estoque baixo",
      value: summary.low_stock_products,
      trend: summary.weekly_low_stock_products,
      periodLabel: "esta semana",
      icon: "warning-outline",
      accent: "yellow",
      href: "/(tabs)/more/intelligence",
    },
    {
      label: "Sem estoque",
      value: summary.out_of_stock_products,
      trend: summary.weekly_out_of_stock_products,
      periodLabel: "esta semana",
      icon: "remove-circle-outline",
      accent: "red",
      href: "/(tabs)/more/intelligence",
    },
    {
      label: "Movimentações",
      value: summary.total_movements,
      trend: summary.monthly_movements,
      periodLabel: "este mês",
      icon: "swap-horizontal-outline",
      accent: "blue",
      href: "/(tabs)/movements",
    },
  ] as const;

  return (
    <View style={styles.container}>
      {cards.map((card, index) => (
        <FadeIn
          key={card.label}
          index={index}
          delay={120}
          from="scale"
          style={styles.item}
        >
          <DashboardStatCard
            label={card.label}
            value={card.value}
            trend={card.trend}
            periodLabel={card.periodLabel}
            icon={card.icon}
            accent={card.accent}
            countDelay={200 + index * 90}
            onPress={() => router.push(card.href)}
          />
        </FadeIn>
      ))}
    </View>
  );
}
