import { Image, StyleSheet, Text, View } from "react-native";

import { colors } from "../../theme/colors";

type UserAvatarProps = {
  name?: string | null;
  avatarUrl?: string | null;
  size?: number;
  /** Anel neon ao redor da foto. */
  ring?: boolean;
};

export function getInitials(name?: string | null) {
  const parts = (name ?? "Usuário").trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Foto do usuário com fallback elegante para as iniciais.
 */
export function UserAvatar({
  name,
  avatarUrl,
  size = 40,
  ring = true,
}: UserAvatarProps) {
  const radius = size / 2;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: radius,
          borderWidth: ring ? Math.max(1, size / 28) : 0,
        },
      ]}
    >
      {avatarUrl ? (
        <Image
          source={{ uri: avatarUrl }}
          style={{ width: "100%", height: "100%", borderRadius: radius }}
          resizeMode="cover"
          accessibilityLabel={`Foto de ${name ?? "usuário"}`}
        />
      ) : (
        <Text
          style={[styles.initials, { fontSize: Math.max(11, size * 0.34) }]}
        >
          {getInitials(name)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderColor: colors.neon.green,
    backgroundColor: colors.dark.cardHover,
  },

  initials: {
    color: colors.text.primary,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
