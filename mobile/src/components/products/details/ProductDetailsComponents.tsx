import React from "react";
import { FanGauge } from "expo-charts";
import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import type { Product } from "../../../modules/products/product.types";
import type { StockMovement } from "../../../modules/stock-movements/stockMovement.types";
import type { StockIntelligenceItem } from "../../../modules/stock-intelligence/stockIntelligence.types";
import { palette, styles } from "./ProductDetails.styles";
import { actionStyles } from "./ProductActionButtons.styles";
import { heroStyles } from "./ProductHero/ProductHero.styles";
import { intelligenceStyles } from "./ProductIntelligenceCard/ProductIntelligenceCard.styles";
import { valuesStyles } from "./ProductValuesCard/ProductValuesCard.styles";
import { infoCardStyles } from "./ProductInfoCard/ProductInfoCard.styles";
import { descriptionStyles } from "./ProductDescriptionCard/ProductDescriptionCard.styles";
import { movementsStyles } from "./ProductMovementsCard/ProductMovementsCard.styles";
import { stockCardStyles } from "./ProductStockCard/ProductStockCard.styles";

function formatNumber(value: string | null) {
  if (value === null) return "—";
  return Number(value).toLocaleString("pt-BR", { maximumFractionDigits: 3 });
}

function formatCurrency(value: string) {
  return Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("pt-BR");
}

function formatMovementDateTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return { date: "--/--/----", time: "--:--" };
  }

  return {
    date: new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date),
    time: new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date),
  };
}

function stockStatus(product: Product) {
  const stock = Number(product.current_stock);

  if (stock <= 0) {
    return {
      label: "Sem estoque",
      color: palette.red,
      background: "rgba(255,51,102,0.12)",
      icon: "close-circle" as const,
    };
  }

  if (stock <= Number(product.min_stock)) {
    return {
      label: "Estoque baixo",
      color: palette.yellow,
      background: "rgba(255,184,0,0.12)",
      icon: "alert-circle" as const,
    };
  }

  return {
    label: "Em estoque",
    color: palette.green,
    background: "rgba(0,229,153,0.12)",
    icon: "checkmark-circle" as const,
  };
}

function riskStatus(level: StockIntelligenceItem["risk_level"]) {
  const map = {
    OUT_OF_STOCK: ["Sem estoque", palette.red],
    CRITICAL: ["Crítico", palette.red],
    HIGH: ["Alto risco", palette.red],
    MEDIUM: ["Atenção", palette.yellow],
    LOW: ["Baixo risco", palette.green],
    NO_DATA: ["Sem dados", palette.secondary],
  } as const;
  return map[level] ?? map.NO_DATA;
}

function SectionTitle({ icon, title }: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
}) {
  const iconColor = title === "Descrição" ? palette.text : palette.green;

  return (
    <View style={styles.sectionTitleContainer}>
      <Ionicons name={icon} size={29} color={iconColor} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

export function ProductDetailsHeader({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.topBar}>
      <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={styles.backIcon}>
        <Ionicons name="arrow-back" size={25} color={palette.text} />
      </TouchableOpacity>
    </View>
  );
}

export function ProductHero({ product }: { product: Product }) {
  const status = stockStatus(product);
  return (
    <View style={heroStyles.hero}>
      <Text style={heroStyles.productName}>{product.name}</Text>
      <Text style={heroStyles.sku}>SKU: {product.sku}</Text>
      <View
        style={[
          heroStyles.badge,
          {
            backgroundColor: status.background,
            borderColor: status.color,
          },
        ]}
      >
        <Ionicons name={status.icon} size={19} color={status.color} />
        <Text style={[heroStyles.badgeText, { color: status.color }]}>{status.label}</Text>
      </View>
    </View>
  );
}

export function ProductStockCard({ product }: { product: Product }) {
  return (
    <View style={stockCardStyles.container}>
            <View style={stockCardStyles.accent} />
<SectionTitle icon="cube-outline" title="Estoque atual" />

      <View style={stockCardStyles.stockOverview}>
        <View style={stockCardStyles.stockCurrent}>
          <View style={stockCardStyles.stockMain}>
            <Text style={stockCardStyles.metricValue}>
              {formatNumber(product.current_stock)} {product.unit}
            </Text>
          </View>
        </View>

        <View style={stockCardStyles.stockLimit}>
          <View style={stockCardStyles.stockDivider} />
          <Text style={stockCardStyles.metricLabel}>Mínimo</Text>
          <Text style={stockCardStyles.metricValue}>
            {formatNumber(product.min_stock)} {product.unit}
          </Text>
        </View>

        <View style={stockCardStyles.stockLimit}>
          <View style={stockCardStyles.stockDivider} />
          <Text style={stockCardStyles.metricLabel}>Máximo</Text>
          <Text style={stockCardStyles.metricValue}>
            {formatNumber(product.max_stock)} {product.unit}
          </Text>
        </View>
      </View>
    </View>
  );
}
export function ProductIntelligenceCard({
  item,
  unit,
  onDetails,
}: {
  item: StockIntelligenceItem;
  unit: string;
  onDetails: () => void;
}) {
  const [label, color] = riskStatus(item.risk_level);

  const consumption = `${formatNumber(item.average_daily_consumption)} ${unit}/dia`;

  const estimatedDays =
    item.estimated_days_until_min_stock === null
      ? null
      : Number(item.estimated_days_until_min_stock);

  const gaugeValue =
    estimatedDays === null
      ? 0
      : Math.min(Math.max(estimatedDays, 0), 30);

  const gaugeColors: [string, string] =
    estimatedDays === null
      ? [palette.secondary, palette.secondary]
      : [palette.red, palette.green];

  const gaugeValueLabel =
    estimatedDays === null
      ? "—"
      : formatNumber(item.estimated_days_until_min_stock);

  const estimatedDaysLabel =
    estimatedDays === null
      ? "—"
      : `≈ ${formatNumber(item.estimated_days_until_min_stock)} dias`;

  return (
    <View style={intelligenceStyles.container}>
            <View style={intelligenceStyles.accent} />
<View style={intelligenceStyles.header}>
        <View style={intelligenceStyles.titleContainer}>
          <Ionicons name="sparkles-outline" size={29} color={palette.green} />
          <Text style={intelligenceStyles.title}>
            Inteligência de estoque
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.75}
          onPress={onDetails}
          style={intelligenceStyles.detailsButton}
        >
          <Text style={intelligenceStyles.link}>Ver detalhes </Text>
          <Ionicons name="arrow-forward" size={15} color="#00E599" />
        </TouchableOpacity>
      </View>

      <View style={intelligenceStyles.metrics}>
        <View style={intelligenceStyles.riskColumn}>
          <View style={intelligenceStyles.gauge}>
            <FanGauge
              value={gaugeValue}
              max={30}
              bars={28}
              colors={gaugeColors}
              trackColor="#29445C"
              size={100}
              thickness={5}
              innerRadius={0.9}
              formatValue={() => gaugeValueLabel}
              label="dias"
              animate
              style={{ width: 100 }}
              accessibilityLabel={
                estimatedDays === null
                  ? "Sem dados de dias estimados até o estoque mínimo"
                  : `${gaugeValueLabel} dias estimados até o estoque mínimo`
              }
            />
          </View>

          <Text style={intelligenceStyles.metricLabel}>
            Risco do estoque
          </Text>

          <Text style={[intelligenceStyles.riskValue, { color }]}>
            {label.replace("Baixo risco", "Baixo")}
          </Text>
        </View>

        <View style={intelligenceStyles.divider} />

        <View style={intelligenceStyles.metricColumn}>
          <View style={intelligenceStyles.metricVisual}><Ionicons name="bar-chart" size={25} color={palette.green} /></View>
          <Text style={intelligenceStyles.metricLabel}>
            Consumo médio
          </Text>
          <Text style={intelligenceStyles.metricValue}>
            {consumption}
          </Text>
        </View>

        <View style={intelligenceStyles.divider} />

        <View style={intelligenceStyles.metricColumn}>
          <View style={intelligenceStyles.metricVisual}><Ionicons name="calendar-outline" size={25} color={palette.green} /></View>
          <Text style={intelligenceStyles.metricLabel}>
            Até o mínimo
          </Text>
          <Text
            style={[
              intelligenceStyles.metricValue,
              intelligenceStyles.daysValue,
            ]}
          >
            {estimatedDaysLabel}
          </Text>
        </View>
      </View>
    </View>
  );
}
export function ProductValuesCard({ product }: { product: Product }) {
  return (
    <View style={valuesStyles.container}>
            <View style={valuesStyles.accent} />
<View style={valuesStyles.header}>
        <MaterialCommunityIcons name="currency-usd" size={29} color="#00E599" />
        <Text style={valuesStyles.headerTitle}>Valores</Text>
      </View>

      <View style={valuesStyles.valuesRow}>
        <View style={valuesStyles.valueColumn}>
          <Text style={valuesStyles.columnLabel}>Preço de custo</Text>
          <Text style={valuesStyles.columnValue}>
            {formatCurrency(product.cost_price)}
          </Text>
        </View>

        <View style={valuesStyles.verticalDivider} />

        <View style={valuesStyles.valueColumn}>
          <Text style={valuesStyles.columnLabel}>Preço de venda</Text>
          <Text style={valuesStyles.columnValue}>
            {formatCurrency(product.sale_price)}
          </Text>
        </View>

        <View style={valuesStyles.verticalDivider} />

        <View style={valuesStyles.unitColumn}>
          <View style={valuesStyles.unitLabel}>
            <Ionicons name="pricetag-outline" size={15} color="#AAB9D0" />
            <Text style={valuesStyles.columnLabel}>Unidade</Text>
          </View>
          <Text style={valuesStyles.columnValue}>{product.unit}</Text>
        </View>
      </View>
    </View>
  );
}
export function ProductInformationCard({ product, categoryName, supplierName }: { product: Product; categoryName: string; supplierName: string }) {
  return (
    <View style={infoCardStyles.container}>

            <View style={infoCardStyles.accent} />
<View style={infoCardStyles.header}>
        <Ionicons name="information-circle-outline" size={29} color={palette.green} />
        <Text style={infoCardStyles.headerTitle}>Informações</Text>
      </View>

      <View style={infoCardStyles.informationRow}>
        <View style={[infoCardStyles.informationColumn, infoCardStyles.firstColumn]}>
          <View style={infoCardStyles.columnIcon}>
            <MaterialCommunityIcons name="view-grid-outline" size={28} color={palette.green} />
          </View>
          <View style={infoCardStyles.columnText}>
            <Text style={infoCardStyles.label}>Categoria</Text>
            <Text style={infoCardStyles.value} numberOfLines={1}>
              {categoryName || "—"}
            </Text>
          </View>
        </View>

        <View style={infoCardStyles.verticalDivider} />

        <View style={[infoCardStyles.informationColumn, infoCardStyles.supplierColumn]}>
          <View style={infoCardStyles.columnIcon}>
            <MaterialCommunityIcons name="truck-outline" size={30} color={palette.green} />
          </View>
          <View style={infoCardStyles.columnText}>
            <Text style={infoCardStyles.label}>Fornecedor</Text>
            <Text style={infoCardStyles.value} numberOfLines={1}>
              {supplierName || "—"}
            </Text>
          </View>
        </View>

        <View style={infoCardStyles.verticalDivider} />

        <View style={[infoCardStyles.informationColumn, infoCardStyles.statusColumn]}>
          <View style={infoCardStyles.statusIndicator}>
            <View
              style={[
                infoCardStyles.statusDot,
                !product.is_active && { backgroundColor: palette.red },
              ]}
            />
          </View>
          <View style={infoCardStyles.columnText}>
            <Text style={infoCardStyles.label}>Status</Text>
            <Text
              style={[
                product.is_active
                  ? infoCardStyles.statusActive
                  : infoCardStyles.statusInactive,
              ]}
            >
              {product.is_active ? "Ativo" : "Inativo"}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
export function ProductDescriptionCard({ description }: { description: string }) {
  return (
    <View style={descriptionStyles.container}>
            <View style={descriptionStyles.accent} />
<SectionTitle icon="document-text-outline" title="Descrição" />
      <Text style={descriptionStyles.description}>{description}</Text>
    </View>
  );
}
function DetailRow({ label, value, rowStyles }: {
  label: string;
  value: string;
  rowStyles: Pick<typeof valuesStyles, "row" | "rowLabel" | "rowValue">;
}) {
  return (
    <View style={rowStyles.row}>
      <Text style={rowStyles.rowLabel}>{label}</Text>
      <Text style={rowStyles.rowValue}>{value}</Text>
    </View>
  );
}
export function ProductMovementsCard({
  movements,
  unit,
}: {
  movements: StockMovement[];
  unit: string;
}) {
  const movementConfig = {
    IN: {
      title: "Entrada",
      color: "#00E599",
      background: "rgba(0,229,153,0.16)",
      icon: "arrow-up",
    },
    OUT: {
      title: "Saída",
      color: "#FF3366",
      background: "rgba(255,51,102,0.16)",
      icon: "arrow-down",
    },
    ADJUSTMENT: {
      title: "Ajuste",
      color: "#9D4EDD",
      background: "rgba(157,78,221,0.18)",
      icon: "swap-horizontal",
    },
  } as const;

  return (
    <View style={movementsStyles.container}>
            <View style={movementsStyles.accent} />
<View style={movementsStyles.header}>
        <SectionTitle icon="swap-horizontal-outline" title="Movimentações recentes" />
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => router.push("/(tabs)/movements")}
          style={movementsStyles.viewAllButton}
        >
          <Text style={movementsStyles.link}>Ver todas </Text>
          <Ionicons name="arrow-forward" size={15} color="#00E599" />
        </TouchableOpacity>
      </View>

      {movements.length === 0 ? (
        <Text style={movementsStyles.emptyText}>
          Nenhuma movimentação encontrada.
        </Text>
      ) : (
        <View style={movementsStyles.movementsInner}>
          {movements.map((movement, index) => {
          const config = movementConfig[movement.movement_type];
          const isAdjustment = movement.movement_type === "ADJUSTMENT";
          const adjustmentDelta =
            Number(movement.new_stock) - Number(movement.previous_stock);

          const quantityValue = isAdjustment
            ? Math.abs(adjustmentDelta)
            : Number(movement.quantity);

          const quantitySign =
            movement.movement_type === "IN"
              ? "+"
              : movement.movement_type === "OUT"
                ? "−"
                : adjustmentDelta >= 0
                  ? "+"
                  : "−";

          const dateTime = formatMovementDateTime(movement.created_at);

          return (
            <React.Fragment key={movement.id}>
              {index > 0 && <View style={movementsStyles.separator} />}

              <View style={movementsStyles.movement}>
                <View
                  style={[
                    movementsStyles.movementIcon,
                    { backgroundColor: config.background },
                  ]}
                >
                  <Ionicons
                    name={config.icon}
                    size={29}
                    color={config.color}
                  />
                </View>

                <View style={movementsStyles.movementInfo}>
                  <Text style={movementsStyles.movementTitle}>
                    {config.title}
                  </Text>

                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={movementsStyles.movementDate}>
                      {dateTime.date}
                    </Text>
                    <Text
                      style={[
                        movementsStyles.movementDate,
                        { color: "#FFFFFF", marginHorizontal: 5 },
                      ]}
                    >
                      •
                    </Text>
                    <Text style={movementsStyles.movementDate}>
                      {dateTime.time}
                    </Text>
                  </View>
                </View>

                <View style={{ alignItems: "flex-end" }}>
                  <Text
                    style={[
                      movementsStyles.movementAmount,
                      { color: config.color },
                    ]}
                  >
                    {quantitySign}{formatNumber(String(quantityValue))} {unit}
                  </Text>

                  <Text style={movementsStyles.movementDate}>
                    Estoque: {formatNumber(movement.new_stock)}
                  </Text>
                </View>
              </View>
            </React.Fragment>
          );
          })}
        </View>
      )}
    </View>
  );
}
export function ProductDetailsActions({ product, loading, onEdit, onDeactivate, onRestore }: {
  product: Product; loading: boolean; onEdit: () => void; onDeactivate: () => void; onRestore: () => void;
}) {
  return (
    <View style={actionStyles.container}>
      <TouchableOpacity
        disabled={loading}
        activeOpacity={0.75}
        onPress={onEdit}
        style={[actionStyles.actionButton, actionStyles.editButton, loading && actionStyles.disabled]}
      >
        <Feather name="edit-2" size={14} color={palette.green} />
        <Text style={[actionStyles.actionText, actionStyles.editText]}>
          Editar produto
        </Text>
      </TouchableOpacity>

      {product.is_active ? (
        <TouchableOpacity
          disabled={loading}
          activeOpacity={0.75}
          onPress={onDeactivate}
          style={[actionStyles.actionButton, actionStyles.deactivateButton, loading && actionStyles.disabled]}
        >
          <Feather name="minus-circle" size={14} color={palette.red} />
          <Text style={[actionStyles.actionText, actionStyles.dangerText]}>
            {loading ? "Aguarde..." : "Desativar produto"}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          disabled={loading}
          activeOpacity={0.75}
          onPress={onRestore}
          style={[actionStyles.actionButton, actionStyles.restoreButton, loading && actionStyles.disabled]}
        >
          <Feather name="rotate-ccw" size={14} color={palette.green} />
          <Text style={[actionStyles.actionText, actionStyles.restoreText]}>
            {loading ? "Aguarde..." : "Restaurar produto"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );











}


