import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  days: number;
  onChangePeriod: (days: number) => void;
};

const PERIOD_OPTIONS = [7, 30, 90];

export function ProductPeriodFilter({ days, onChangePeriod }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Ionicons name="calendar-outline" size={17} color="#00E599" />
        <Text style={styles.label}>Período de análise</Text>
      </View>

      <View style={styles.options}>
        {PERIOD_OPTIONS.map((period, index) => {
          const active = days === period;

          return (
            <Pressable
              key={period}
              onPress={() => onChangePeriod(period)}
              style={[
                styles.option,
                index === PERIOD_OPTIONS.length - 1 && styles.lastOption,
                active && styles.optionActive,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  active && styles.optionTextActive,
                ]}
              >
                {period} dias
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 12,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  options: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0B131E",
    borderWidth: 1,
    borderColor: "#1E4052",
    borderRadius: 28,
    overflow: "hidden",
  },
  option: {
    flex: 1,
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRightWidth: 1,
    borderRightColor: "#1E4052",
  },
  lastOption: {
    borderRightWidth: 0,
  },
  optionActive: {
    backgroundColor: "rgba(0,229,153,0.16)",
    borderWidth: 1,
    borderColor: "#00E599",
    borderRadius: 28,
  },
  optionText: {
    color: "#8B9BB4",
    fontSize: 13,
    fontWeight: "600",
  },
  optionTextActive: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
});
