import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  productName: string;
  sku: string;
  onBack: () => void;
};

export function ProductIntelligenceHeader({
  productName,
  sku,
  onBack,
}: Props) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={21} color="#FFFFFF" />
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.eyebrow}>INTELIGÊNCIA DE ESTOQUE</Text>
        <Text style={styles.title}>{productName}</Text>
        <Text style={styles.sku}>SKU: {sku}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0D1520",
    borderWidth: 1,
    borderColor: "#1E2A3B",
    marginRight: 14,
  },
  content: {
    flex: 1,
    paddingTop: 2,
  },
  eyebrow: {
    color: "#00E599",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 7,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 5,
  },
  sku: {
    color: "#8B9BB4",
    fontSize: 12,
    fontWeight: "500",
  },
});

