import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./PeriodFilter.styles";

const PERIOD_OPTIONS = [7, 30, 90];

type Props = {
  days: number;
  onChangePeriod: (days: number) => void;
};

export default function PeriodFilter({ days, onChangePeriod }: Props) {
  return (
    <View style={styles.periodSection}>
      <View style={styles.sectionLabelRow}>
        <Ionicons
          name="calendar"
          size={23}
          color="#00E599"
          style={styles.sectionIcon}
        />
        <Text style={styles.sectionLabel}>Período de análise</Text>
      </View>

      <View style={styles.periodRow}>
        {PERIOD_OPTIONS.map((option, index) => {
          const active = days === option;

          return (
            <Pressable
              key={option}
              onPress={() => onChangePeriod(option)}
              style={[
                styles.periodButton,
                index === PERIOD_OPTIONS.length - 1 && styles.periodButtonLast,
                active && styles.periodButtonActive,
              ]}
            >
              <Ionicons
                name="calendar-outline"
                size={19}
                color={active ? "#00E599" : "#8B9BB4"}
              />
              <Text
                style={[
                  styles.periodButtonText,
                  active && styles.periodButtonTextActive,
                ]}
              >
                {option} dias
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
