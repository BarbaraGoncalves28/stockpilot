import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { formatProductIntelligenceNumber } from "../../utils/productIntelligence.utils";

type Props = {
  currentStock: string;
  minStock: string;
};

export function StockLevelCard({ currentStock, minStock }: Props) {
  const current = Number(currentStock);
  const minimum = Number(minStock);

  const validValues =
    Number.isFinite(current) &&
    Number.isFinite(minimum) &&
    current >= 0 &&
    minimum >= 0;

  const percentage =
    validValues && minimum > 0
      ? Math.min((current / minimum) * 100, 100)
      : 0;

  const isBelowMinimum = validValues && current < minimum;
  const difference = validValues ? Math.abs(current - minimum) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Nível de estoque</Text>
          <Text style={styles.subtitle}>
            Comparação com o estoque mínimo
          </Text>
        </View>

        <Ionicons name="stats-chart-outline" size={21} color="#00E599" />
      </View>

      <View style={styles.valuesRow}>
        <View>
          <Text style={styles.valueLabel}>ESTOQUE ATUAL</Text>
          <Text style={styles.currentValue}>
            {formatProductIntelligenceNumber(currentStock)}
          </Text>
        </View>

        <View style={styles.minimumValueContainer}>
          <Text style={styles.valueLabel}>MÍNIMO</Text>
          <Text style={styles.minimumValue}>
            {formatProductIntelligenceNumber(minStock)}
          </Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${percentage}%`,
              backgroundColor: isBelowMinimum ? "#FF5C6C" : "#00E599",
            },
          ]}
        />
      </View>

      <View style={styles.footer}>
        {validValues ? (
          <>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isBelowMinimum ? "#FF5C6C" : "#00E599" },
              ]}
            />
            <Text style={styles.footerText}>
              {minimum === 0
                ? "Não há estoque mínimo configurado."
                : isBelowMinimum
                  ? `${formatProductIntelligenceNumber(difference)} unidades abaixo do mínimo`
                  : `${formatProductIntelligenceNumber(difference)} unidades acima do mínimo`}
            </Text>
          </>
        ) : (
          <Text style={styles.footerText}>
            Não foi possível comparar os níveis de estoque.
          </Text>
        )}
      </View>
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
    justifyContent: "space-between",
    marginBottom: 22,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 5,
  },
  subtitle: {
    color: "#8B9BB4",
    fontSize: 11,
  },
  valuesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  minimumValueContainer: {
    alignItems: "flex-end",
  },
  valueLabel: {
    color: "#65758D",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  currentValue: {
    color: "#00E599",
    fontSize: 25,
    fontWeight: "800",
  },
  minimumValue: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "800",
  },
  progressTrack: {
    height: 9,
    backgroundColor: "#1E2A3B",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 13,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 8,
  },
  footerText: {
    color: "#8B9BB4",
    fontSize: 11,
    flex: 1,
  },
});
