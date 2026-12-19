import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { FadeIn, Pulse } from "../../../../components/motion";
import { styles } from "./DashboardGreeting.styles";

type DashboardGreetingProps = {
  name: string;
};

function getGreeting(date: Date) {
  const hour = date.getHours();

  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

function formatToday(date: Date) {
  const formatted = date.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function DashboardGreeting({
  name,
}: DashboardGreetingProps) {
  const firstName = name.trim().split(/\s+/)[0] || "usuário";
  const now = new Date();

  return (
    <FadeIn from="down" style={styles.container}>
      <View pointerEvents="none" style={styles.glow} />

      <View style={styles.content}>
        <View style={styles.liveRow}>
          <Pulse minOpacity={0.25} maxScale={1.35} style={styles.liveDot} />
          <Text style={styles.liveText}>{formatToday(now)}</Text>
        </View>

        <Text style={styles.title}>
          {getGreeting(now)}, {firstName}!
        </Text>

        <Text style={styles.subtitle}>
          Aqui está o resumo do seu estoque hoje.
        </Text>
      </View>

      <View style={styles.badge}>
        <Ionicons name="pulse" size={22} color="#00D1FF" />
      </View>
    </FadeIn>
  );
}
