import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./StockIntelligenceHeader.styles";

type Props = {
  onBack: () => void;
};

export default function StockIntelligenceHeader({ onBack }: Props) {
  return (
    <View style={styles.header}>
      <Pressable onPress={onBack} style={styles.backButton} hitSlop={8}>
        <Ionicons name="arrow-back" size={21} color="#FFFFFF" />
      </Pressable>

      <View style={styles.headerText}>
        <Text style={styles.eyebrow}>INTELIGÊNCIA DE ESTOQUE</Text>
        <Text style={styles.title}>Estoque inteligente</Text>
        <Text style={styles.subtitle}>
          Entenda o consumo e antecipe riscos.
        </Text>
      </View>
    </View>
  );
}
