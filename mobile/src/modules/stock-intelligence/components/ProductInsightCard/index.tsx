import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  dailyConsumption: string;
  estimatedDays: string | null;
  period: number;
};

export function ProductInsightCard({
  dailyConsumption,
  estimatedDays,
  period,
}: Props) {
  const hasConsumption = Number(dailyConsumption) > 0;
  const hasEstimate =
    estimatedDays !== null &&
    Number.isFinite(Number(estimatedDays));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="bulb-outline" size={20} color="#00E599" />
        </View>
        <Text style={styles.title}>Entenda os indicadores</Text>
      </View>

      <Text style={styles.description}>
        {hasConsumption
          ? `O consumo médio diário foi calculado com base nas movimentações dos últimos ${period} dias.`
          : `Não foi identificado consumo no período de ${period} dias analisado.`}
      </Text>

      <View style={styles.divider} />

      <View style={styles.insightRow}>
        <Ionicons
          name="analytics-outline"
          size={17}
          color="#8B9BB4"
        />
        <Text style={styles.insightText}>
          {hasEstimate
            ? `Com o consumo atual, a estimativa até atingir o estoque mínimo é de ${Number(estimatedDays).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} dias.`
            : "Não há dados suficientes para estimar quando o estoque atingirá o mínimo."}
        </Text>
      </View>

      <Text style={styles.note}>
        As estimativas consideram o histórico do período selecionado e podem
        variar conforme novas movimentações.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: "#0D1520",
    borderWidth: 1,
    borderColor: "#1E2A3B",
    marginBottom: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(0,229,153,0.10)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  description: {
    color: "#B3C0D2",
    fontSize: 12,
    lineHeight: 19,
  },
  divider: {
    height: 1,
    backgroundColor: "#1E2A3B",
    marginVertical: 15,
  },
  insightRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
  },
  insightText: {
    flex: 1,
    color: "#B3C0D2",
    fontSize: 12,
    lineHeight: 19,
  },
  note: {
    color: "#65758D",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 13,
  },
});
