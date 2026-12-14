import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./StockOverviewHero.styles";

type Props = {
  days: number;
  totalProducts: number;
  alerts: number;
  averageConsumption: string;
};

export default function StockOverviewHero({
  days,
  totalProducts,
  alerts,
  averageConsumption,
}: Props) {
  return (
    <View style={styles.heroCard}>
      <View style={styles.heroTop}>
        <View style={styles.heroIcon}>
          <Ionicons name="bar-chart" size={22} color="#00E599" />
        </View>

        <View style={styles.heroTextContent}>
          <Text style={styles.heroTitle}>Visão geral do estoque</Text>
          <Text style={styles.heroDescription}>
            O consumo médio é estimado com base nas saídas de estoque registradas nos últimos {days} dias.
          </Text>
        </View>
      </View>

      <View style={styles.heroStats}>
        <View style={styles.heroStat}>
          <View style={styles.heroStatTop}>
            <Ionicons name="cube-outline" size={27} color="#00E599" />
            <Text style={styles.heroStatValue}>{totalProducts}</Text>
          </View>
          <Text style={styles.heroStatLabel}>Produtos</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.heroStat}>
          <View style={styles.heroStatTop}>
            <Ionicons name="warning-outline" size={29} color="#FFB800" />
            <Text style={[styles.heroStatValue, styles.warningValue]}>
              {alerts}
            </Text>
          </View>
          <Text style={[styles.heroStatLabel, styles.warningLabel]}>
            Em atenção
          </Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.heroStat}>
          <View style={styles.heroStatTop}>
            <Ionicons name="trending-up" size={28} color="#00E599" />
            <Text style={styles.heroStatValue}>{averageConsumption}</Text>
          </View>
          <Text style={styles.heroStatLabel}>Consumo/dia</Text>
        </View>
      </View>
    </View>
  );
}


