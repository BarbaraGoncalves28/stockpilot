import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import type { StockRiskLevel } from "../../stockIntelligence.types";
import {
  getProductRiskDescription,
  getProductRiskLabel,
} from "../../utils/productIntelligence.utils";

type Props = {
  riskLevel: StockRiskLevel;
};

const riskStyles: Record<
  StockRiskLevel,
  {
    color: string;
    background: string;
    border: string;
    icon: keyof typeof Ionicons.glyphMap;
  }
> = {
  OUT_OF_STOCK: {
    color: "#FF5C6C",
    background: "rgba(255,92,108,0.10)",
    border: "rgba(255,92,108,0.35)",
    icon: "close-circle",
  },
  CRITICAL: {
    color: "#FF5C6C",
    background: "rgba(255,92,108,0.10)",
    border: "rgba(255,92,108,0.35)",
    icon: "alert-circle",
  },
  HIGH: {
    color: "#FFB547",
    background: "rgba(255,181,71,0.10)",
    border: "rgba(255,181,71,0.35)",
    icon: "warning",
  },
  MEDIUM: {
    color: "#FFD166",
    background: "rgba(255,209,102,0.10)",
    border: "rgba(255,209,102,0.35)",
    icon: "alert",
  },
  LOW: {
    color: "#00E599",
    background: "rgba(0,229,153,0.10)",
    border: "rgba(0,229,153,0.35)",
    icon: "checkmark-circle",
  },
  NO_DATA: {
    color: "#8B9BB4",
    background: "rgba(139,155,180,0.10)",
    border: "rgba(139,155,180,0.30)",
    icon: "information-circle",
  },
};

export function ProductRiskCard({ riskLevel }: Props) {
  const appearance = riskStyles[riskLevel];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: appearance.background,
          borderColor: appearance.border,
        },
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: appearance.background },
        ]}
      >
        <Ionicons
          name={appearance.icon}
          size={24}
          color={appearance.color}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.eyebrow}>NÍVEL DE RISCO</Text>
        <Text style={[styles.title, { color: appearance.color }]}>
          {getProductRiskLabel(riskLevel)}
        </Text>
        <Text style={styles.description}>
          {getProductRiskDescription(riskLevel)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 17,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 22,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  content: {
    flex: 1,
  },
  eyebrow: {
    color: "#8B9BB4",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 6,
  },
  description: {
    color: "#B3C0D2",
    fontSize: 12,
    lineHeight: 18,
  },
});
