import { ComponentProps, useEffect, useMemo, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";

import { useAuth } from "../../auth/AuthContext";
import {
  AmbientGlow,
  FadeIn,
  PressableScale,
  Pulse,
  Skeleton,
} from "../../components/motion";
import { useNotifications } from "../../modules/notifications/NotificationsContext";
import {
  formatRelativeTime,
  type AppNotification,
  type NotificationKind,
} from "../../modules/notifications/notifications.utils";
import { colors } from "../../theme/colors";

type Filter = "all" | "unread" | "alert" | "movement";

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "Todas" },
  { key: "unread", label: "Não lidas" },
  { key: "alert", label: "Alertas" },
  { key: "movement", label: "Atividade" },
];

const kindStyle: Record<
  NotificationKind,
  { color: string; icon: ComponentProps<typeof Ionicons>["name"] }
> = {
  critical: { color: colors.neon.red, icon: "alert-circle" },
  warning: { color: colors.neon.yellow, icon: "warning" },
  info: { color: colors.neon.blue, icon: "information-circle" },
  entry: { color: colors.neon.green, icon: "arrow-down-circle" },
  exit: { color: colors.neon.red, icon: "arrow-up-circle" },
  adjustment: { color: colors.neon.purple, icon: "options" },
};

function NotificationCard({
  item,
  read,
  onPress,
}: {
  item: AppNotification;
  read: boolean;
  onPress: () => void;
}) {
  const style = kindStyle[item.kind];

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${item.title}. ${item.description}${read ? "" : ". Não lida"}`}
      onPress={onPress}
      scaleTo={0.98}
      style={[
        styles.card,
        !read && {
          borderColor: `${style.color}55`,
          backgroundColor: `${style.color}0D`,
        },
      ]}
    >
      <View style={[styles.cardIcon, { backgroundColor: `${style.color}1A` }]}>
        <Ionicons name={style.icon} size={21} color={style.color} />
      </View>

      <View style={styles.cardBody}>
        <Text numberOfLines={2} style={[styles.cardTitle, read && styles.cardTitleRead]}>
          {item.title}
        </Text>
        <Text numberOfLines={2} style={styles.cardDescription}>
          {item.description}
        </Text>
        <Text style={styles.cardTime}>{formatRelativeTime(item.createdAt)}</Text>
      </View>

      {!read ? (
        <Pulse
          minOpacity={0.35}
          maxScale={1.25}
          style={[styles.unreadDot, { backgroundColor: style.color, shadowColor: style.color }]}
        />
      ) : (
        <Ionicons name="chevron-forward" size={18} color={colors.text.muted} />
      )}
    </PressableScale>
  );
}

export default function NotificationsScreen() {
  const { accessToken } = useAuth();
  const {
    notifications,
    unreadCount,
    loading,
    error,
    isRead,
    markAsRead,
    markAllAsRead,
    refresh,
  } = useNotifications();
  const [filter, setFilter] = useState<Filter>("all");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!accessToken) {
      router.replace("/");
      return;
    }

    refresh();
  }, [accessToken, refresh]);

  const visible = useMemo(
    () =>
      notifications.filter((item) => {
        if (filter === "unread") return !isRead(item.id);
        if (filter === "alert") return item.category === "alert";
        if (filter === "movement") return item.category === "movement";
        return true;
      }),
    [filter, isRead, notifications],
  );

  const alerts = visible.filter((item) => item.category === "alert");
  const activity = visible.filter((item) => item.category === "movement");

  async function handleRefresh() {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  }

  function handleOpen(item: AppNotification) {
    markAsRead(item.id);
    router.push(item.href as Href);
  }

  function handleBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/dashboard");
  }

  const initialLoading = loading && notifications.length === 0;
  let cardIndex = 0;

  const renderGroup = (title: string, items: AppNotification[]) =>
    items.length > 0 ? (
      <View style={styles.group}>
        <Text style={styles.groupTitle}>{title}</Text>
        <View style={styles.groupList}>
          {items.map((item) => (
            <FadeIn key={item.id} index={cardIndex++} delay={120}>
              <NotificationCard
                item={item}
                read={isRead(item.id)}
                onPress={() => handleOpen(item)}
              />
            </FadeIn>
          ))}
        </View>
      </View>
    ) : null;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <AmbientGlow
        orbs={[
          { color: "255, 184, 0", size: 300, top: -140, right: -120 },
          { color: "0, 229, 153", size: 260, bottom: -120, left: -120 },
        ]}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.neon.green}
          />
        }
      >
        <FadeIn from="down" distance={10} style={styles.topBar}>
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            onPress={handleBack}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
          </PressableScale>

          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Notificações</Text>
          </View>

          {unreadCount > 0 ? (
            <PressableScale
              accessibilityRole="button"
              onPress={markAllAsRead}
              style={styles.markAll}
            >
              <Ionicons name="checkmark-done" size={16} color={colors.neon.green} />
              <Text style={styles.markAllText}>Ler todas</Text>
            </PressableScale>
          ) : null}
        </FadeIn>

        <FadeIn index={1} style={styles.summary}>
          <View style={styles.summaryIcon}>
            <Ionicons name="notifications" size={22} color={colors.neon.yellow} />
            {unreadCount > 0 ? (
              <Pulse minOpacity={0.3} maxScale={1.3} style={styles.summaryDot} />
            ) : null}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.summaryTitle}>
              {unreadCount > 0
                ? `${unreadCount} ${unreadCount === 1 ? "notificação não lida" : "notificações não lidas"}`
                : "Tudo em dia"}
            </Text>
            <Text style={styles.summaryText}>
              Alertas de estoque e movimentações recentes do seu inventário.
            </Text>
          </View>
        </FadeIn>

        <FadeIn index={2}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
          >
            {filters.map((option) => {
              const active = option.key === filter;

              return (
                <PressableScale
                  key={option.key}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => setFilter(option.key)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {option.label}
                  </Text>
                  {option.key === "unread" && unreadCount > 0 ? (
                    <View style={[styles.chipCount, active && styles.chipCountActive]}>
                      <Text style={[styles.chipCountText, active && styles.chipCountTextActive]}>
                        {unreadCount}
                      </Text>
                    </View>
                  ) : null}
                </PressableScale>
              );
            })}
          </ScrollView>
        </FadeIn>

        {error && notifications.length === 0 ? (
          <FadeIn style={styles.empty}>
            <View style={[styles.emptyIcon, { backgroundColor: colors.glass.red }]}>
              <Ionicons name="cloud-offline-outline" size={28} color={colors.neon.red} />
            </View>
            <Text style={styles.emptyTitle}>Não foi possível carregar</Text>
            <Text style={styles.emptyText}>{error}</Text>
            <PressableScale accessibilityRole="button" onPress={refresh} style={styles.retry}>
              <Text style={styles.retryText}>Tentar novamente</Text>
            </PressableScale>
          </FadeIn>
        ) : initialLoading ? (
          <View style={styles.groupList}>
            {[0, 1, 2, 3].map((key) => (
              <Skeleton key={key} height={86} radius={18} />
            ))}
          </View>
        ) : visible.length === 0 ? (
          <FadeIn from="scale" style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="checkmark-done-circle" size={30} color={colors.neon.green} />
            </View>
            <Text style={styles.emptyTitle}>
              {filter === "unread" ? "Nenhuma notificação não lida" : "Nada por aqui"}
            </Text>
            <Text style={styles.emptyText}>
              Quando houver alertas de estoque ou novas movimentações, elas aparecem aqui.
            </Text>
          </FadeIn>
        ) : (
          <>
            {renderGroup("Alertas de estoque", alerts)}
            {renderGroup("Atividade recente", activity)}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.dark.base,
    overflow: "hidden",
  },

  content: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingBottom: 48,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 8,
    paddingBottom: 18,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.dark.card,
    borderWidth: 1,
    borderColor: colors.dark.border,
  },


  title: {
    color: colors.text.primary,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  markAll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 153, 0.35)",
    backgroundColor: colors.glass.green,
  },

  markAllText: {
    color: colors.neon.green,
    fontSize: 12,
    fontWeight: "800",
  },

  summary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 184, 0, 0.3)",
    backgroundColor: "rgba(255, 184, 0, 0.06)",
  },

  summaryIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.glass.yellow,
  },

  summaryDot: {
    position: "absolute",
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.neon.red,
  },

  summaryTitle: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: "800",
  },

  summaryText: {
    marginTop: 3,
    color: colors.text.secondary,
    fontSize: 12,
    lineHeight: 17,
  },

  filters: {
    gap: 8,
    paddingVertical: 16,
  },

  chip: {
    height: 36,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.dark.border,
    backgroundColor: colors.dark.card,
  },

  chipActive: {
    borderColor: colors.neon.green,
    backgroundColor: colors.glass.green,
  },

  chipText: {
    color: colors.text.secondary,
    fontSize: 13,
    fontWeight: "700",
  },

  chipTextActive: {
    color: colors.neon.green,
  },

  chipCount: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.dark.cardHover,
  },

  chipCountActive: {
    backgroundColor: colors.neon.green,
  },

  chipCountText: {
    color: colors.text.secondary,
    fontSize: 11,
    fontWeight: "800",
  },

  chipCountTextActive: {
    color: colors.dark.base,
  },

  group: {
    marginBottom: 18,
  },

  groupTitle: {
    marginBottom: 10,
    color: colors.text.secondary,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  groupList: {
    gap: 10,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.dark.border,
    backgroundColor: colors.dark.card,
  },

  cardIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },

  cardBody: {
    flex: 1,
    minWidth: 0,
  },

  cardTitle: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: "800",
  },

  cardTitleRead: {
    fontWeight: "600",
    color: "#C9D3E1",
  },

  cardDescription: {
    marginTop: 3,
    color: colors.text.secondary,
    fontSize: 12,
    lineHeight: 17,
  },

  cardTime: {
    marginTop: 6,
    color: colors.text.muted,
    fontSize: 11,
    fontWeight: "600",
  },

  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
  },

  empty: {
    alignItems: "center",
    paddingVertical: 48,
    paddingHorizontal: 24,
  },

  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.glass.green,
    marginBottom: 16,
  },

  emptyTitle: {
    color: colors.text.primary,
    fontSize: 17,
    fontWeight: "800",
    textAlign: "center",
  },

  emptyText: {
    marginTop: 6,
    maxWidth: 300,
    color: colors.text.secondary,
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
  },

  retry: {
    marginTop: 18,
    paddingHorizontal: 18,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neon.green,
  },

  retryText: {
    color: colors.dark.base,
    fontSize: 14,
    fontWeight: "800",
  },
});
