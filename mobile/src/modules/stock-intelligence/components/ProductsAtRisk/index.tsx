import { Pressable, Text, View } from "react-native";
import type { ComponentProps } from "react";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../../../theme/colors";
import type {
  StockIntelligenceItem,
  StockRiskLevel,
} from "../../stockIntelligence.types";
import { styles } from "./ProductsAtRisk.styles";

type ProductsAtRiskProps = {
  items: StockIntelligenceItem[];
  alertCount: number;
  onSelectProduct: (productId: number) => void;
  getRiskLabel: (risk: StockRiskLevel) => string;
  getRiskColors: (risk: StockRiskLevel) => {
    background: string;
    text: string;
    icon: ComponentProps<typeof Ionicons>["name"];
  };
  formatNumber: (value: string | null, decimals?: number) => string;
};

export default function ProductsAtRisk({
  items,
  alertCount,
  onSelectProduct,
  getRiskLabel,
  getRiskColors,
  formatNumber,
}: ProductsAtRiskProps) {
  return (
    <>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Produtos em atenção</Text>
          <Text style={styles.sectionDescription}>
            Priorize os itens que precisam de acompanhamento.
          </Text>
        </View>

        <View style={styles.alertCount}>
          <Text style={styles.alertCountText}>{items.length}</Text>
        </View>
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="checkmark-circle"
              size={30}
              color={colors.teal[600]}
            />
          </View>

          <Text style={styles.emptyTitle}>Estoque sob controle</Text>

          <Text style={styles.emptyDescription}>
            Nenhum produto apresenta risco de estoque no período analisado.
          </Text>
        </View>
      ) : (
        <View style={styles.productsList}>
          {items.map((item) => {
            const risk = getRiskColors(item.risk_level);

            return (
              <Pressable
                key={item.product_id}
                onPress={() => onSelectProduct(item.product_id)}
                style={({ pressed }) => [
                  styles.productCard,
                  pressed && styles.productCardPressed,
                ]}
              >
                <View
                  style={[
                    styles.productRiskIcon,
                    { backgroundColor: risk.background },
                  ]}
                >
                  <Ionicons
                    name={risk.icon}
                    size={21}
                    color={risk.text}
                  />
                </View>

                <View style={styles.productMain}>
                  <View style={styles.productTitleRow}>
                    <Text style={styles.productName} numberOfLines={1}>
                      {item.product_name}
                    </Text>

                    <View
                      style={[
                        styles.riskBadge,
                        { backgroundColor: risk.background },
                      ]}
                    >
                      <Text
                        style={[
                          styles.riskBadgeText,
                          { color: risk.text },
                        ]}
                      >
                        {getRiskLabel(item.risk_level)}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.productSku}>SKU {item.sku}</Text>

                  <View style={styles.productMetrics}>
                    <View style={styles.metric}>
                      <Text style={styles.metricLabel}>Estoque</Text>
                      <Text style={styles.metricValue}>
                        {formatNumber(item.current_stock)}
                      </Text>
                    </View>

                    <View style={styles.metric}>
                      <Text style={styles.metricLabel}>Mínimo</Text>
                      <Text style={styles.metricValue}>
                        {formatNumber(item.min_stock)}
                      </Text>
                    </View>

                    <View style={styles.metric}>
                      <Text style={styles.metricLabel}>Consumo/dia</Text>
                      <Text style={styles.metricValue}>
                        {formatNumber(item.average_daily_consumption)}
                      </Text>
                    </View>

                    <View style={styles.metric}>
                      <Text style={styles.metricLabel}>Até mínimo</Text>
                      <Text style={styles.metricValue}>
                        {item.estimated_days_until_min_stock === null
                          ? "—"
                          : `${formatNumber(item.estimated_days_until_min_stock)}d`}
                      </Text>
                    </View>
                  </View>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={colors.neutral[400]}
                />
              </Pressable>
            );
          })}
        </View>
      )}

      {alertCount > 0 && (
        <View style={styles.alertInfoCard}>
          <View style={styles.alertInfoIcon}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color={colors.brand[500]}
            />
          </View>

          <View style={styles.alertInfoContent}>
            <Text style={styles.alertInfoTitle}>
              {alertCount}{" "}
              {alertCount === 1 ? "alerta precisa" : "alertas precisam"}{" "}
              de atenção
            </Text>

            <Text style={styles.alertInfoDescription}>
              Os alertas são calculados automaticamente com base no estoque
              atual e no consumo histórico.
            </Text>
          </View>
        </View>
      )}
    </>
  );
}

