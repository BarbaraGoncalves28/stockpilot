import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

type Metric = {
  label: string;
  value: string;
  unit?: string;
  icon: keyof typeof Ionicons.glyphMap;
};

type Props = {
  currentStock: string;
  minStock: string;
  dailyConsumption: string;
  estimatedDays: string;
};

export function ProductMetricsGrid({
  currentStock,
  minStock,
  dailyConsumption,
  estimatedDays,
}: Props) {
  const metrics: Metric[] = [
    {
      label: "Estoque atual",
      value: currentStock,
      unit: "unidades",
      icon: "cube-outline",
    },
    {
      label: "Estoque mínimo",
      value: minStock,
      unit: "unidades",
      icon: "layers-outline",
    },
    {
      label: "Consumo diário",
      value: dailyConsumption,
      unit: "unidades/dia",
      icon: "trending-down-outline",
    },
    {
      label: "Até o mínimo",
      value: estimatedDays,
      unit: "dias estimados",
      icon: "time-outline",
    },
  ];

  return (
    <View style={styles.container}>
      {metrics.map((metric) => (
        <View key={metric.label} style={styles.card}>
          <View style={styles.iconContainer}>
            <Ionicons name={metric.icon} size={19} color="#00E599" />
          </View>

          <Text style={styles.label}>{metric.label}</Text>
          <Text style={styles.value} numberOfLines={1}>
            {metric.value}
          </Text>
          <Text style={styles.unit}>{metric.unit}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 24,
  },
  card: {
    width: "48%",
    minHeight: 142,
    padding: 15,
    borderRadius: 16,
    backgroundColor: "#0D1520",
    borderWidth: 1,
    borderColor: "#1E2A3B",
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "rgba(0,229,153,0.10)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  label: {
    color: "#8B9BB4",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 7,
  },
  value: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
    marginBottom: 3,
  },
  unit: {
    color: "#65758D",
    fontSize: 10,
    fontWeight: "500",
  },
});
