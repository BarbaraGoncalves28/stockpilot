import { Image, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { useAuth } from "../../../auth/AuthContext";
import { useNotifications } from "../../../modules/notifications/NotificationsContext";
import { PressableScale, Pulse } from "../../motion";
import { UserAvatar } from "../../ui";
import { styles } from "./AppNavbar.styles";

export function AppNavbar() {
  const { user } = useAuth();
  const { unreadCount } = useNotifications();

  const badge = unreadCount > 9 ? "9+" : String(unreadCount);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../../../assets/img/logo.png")}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="StockPilot"
      />

      <View style={styles.actions}>
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel={
            unreadCount > 0
              ? `Abrir notificações, ${unreadCount} não lidas`
              : "Abrir notificações"
          }
          scaleTo={0.9}
          onPress={() => router.push("/notifications")}
          style={styles.iconButton}
        >
          <Ionicons
            name={unreadCount > 0 ? "notifications" : "notifications-outline"}
            size={24}
            color="#FFFFFF"
          />

          {unreadCount > 0 ? (
            <>
              <Pulse
                minOpacity={0}
                maxScale={1.6}
                duration={1300}
                style={styles.badgeHalo}
              />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            </>
          ) : null}
        </PressableScale>

        <PressableScale
          accessibilityRole="button"
          accessibilityLabel={`Abrir perfil de ${user?.name ?? "usuário"}`}
          scaleTo={0.9}
          onPress={() => router.push("/profile")}
        >
          <UserAvatar
            name={user?.name}
            avatarUrl={user?.avatar_url}
            size={40}
          />
        </PressableScale>
      </View>
    </View>
  );
}
