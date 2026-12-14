import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../../../theme/colors";
import { styles } from "./StockOverview.styles";

type StockOverviewProps = {
  outOfStock: number;
  critical: number;
  high: number;
  medium: number;
};

export default function StockOverview({
  outOfStock,
  critical,
  high,
  medium,
}: StockOverviewProps) {
  return (
    <View style={styles.riskGrid}>
      <View style={styles.riskCard}>
        <View
          style={[
            styles.riskIcon,
            { backgroundColor: colors.coral[50] },
          ]}
        >
          <Ionicons
            name="close-circle-outline"
            size={20}
            color={colors.coral[600]}
          />
        </View>

        <Text style={styles.riskValue}>{outOfStock}</Text>
        <Text style={styles.riskLabel}>Sem estoque</Text>
      </View>

      <View style={styles.riskCard}>
        <View
          style={[
            styles.riskIcon,
            { backgroundColor: colors.coral[50] },
          ]}
        >
          <Ionicons
            name="alert-circle-outline"
            size={20}
            color={colors.coral[600]}
          />
        </View>

        <Text style={styles.riskValue}>{critical}</Text>
        <Text style={styles.riskLabel}>Críticos</Text>
      </View>

      <View style={styles.riskCard}>
        <View
          style={[
            styles.riskIcon,
            { backgroundColor: colors.amber[50] },
          ]}
        >
          <Ionicons
            name="warning-outline"
            size={20}
            color={colors.amber[600]}
          />
        </View>

        <Text style={styles.riskValue}>{high}</Text>
        <Text style={styles.riskLabel}>Alto risco</Text>
      </View>

      <View style={styles.riskCard}>
        <View
          style={[
            styles.riskIcon,
            { backgroundColor: colors.amber[50] },
          ]}
        >
          <Ionicons
            name="time-outline"
            size={20}
            color={colors.amber[600]}
          />
        </View>

        <Text style={styles.riskValue}>{medium}</Text>
        <Text style={styles.riskLabel}>Médio risco</Text>
      </View>
    </View>
  );
}

