import { ComponentProps } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../theme/colors";
import { PressableScale } from "../motion";
import { Sheet } from "./Sheet";

type Tone = "danger" | "info" | "success";

type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  icon?: ComponentProps<typeof Ionicons>["name"];
  tone?: Tone;
  confirmLabel?: string;
  /** Sem cancelLabel o diálogo vira apenas informativo (um botão). */
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel?: () => void;
};

const toneColor: Record<Tone, string> = {
  danger: colors.neon.red,
  info: colors.neon.blue,
  success: colors.neon.green,
};

/**
 * Diálogo de confirmação próprio — funciona igual no iOS, Android e web
 * (o Alert nativo não aparece na web).
 */
export function ConfirmDialog({
  visible,
  title,
  message,
  icon = "help-circle-outline",
  tone = "info",
  confirmLabel = "Confirmar",
  cancelLabel,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const color = toneColor[tone];

  return (
    <Sheet
      visible={visible}
      variant="center"
      onClose={onCancel ?? onConfirm}
    >
      <View
        style={[
          styles.icon,
          { backgroundColor: `${color}1A`, borderColor: `${color}55` },
        ]}
      >
        <Ionicons name={icon} size={26} color={color} />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>

      <View style={styles.actions}>
        {cancelLabel ? (
          <PressableScale
            accessibilityRole="button"
            containerStyle={styles.actionFlex}
            style={styles.secondary}
            onPress={onCancel}
            disabled={loading}
          >
            <Text style={styles.secondaryText}>{cancelLabel}</Text>
          </PressableScale>
        ) : null}

        <PressableScale
          accessibilityRole="button"
          containerStyle={styles.actionFlex}
          style={[
            styles.primary,
            { backgroundColor: color, shadowColor: color },
          ]}
          onPress={onConfirm}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.dark.base} />
          ) : (
            <Text style={styles.primaryText}>{confirmLabel}</Text>
          )}
        </PressableScale>
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  title: {
    color: colors.text.primary,
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.3,
  },

  message: {
    marginTop: 8,
    color: colors.text.secondary,
    fontSize: 14,
    lineHeight: 21,
  },

  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
  },

  actionFlex: {
    flex: 1,
  },

  secondary: {
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.dark.border,
    backgroundColor: colors.dark.input,
  },

  secondaryText: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: "700",
  },

  primary: {
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },

  primaryText: {
    color: colors.dark.base,
    fontSize: 14,
    fontWeight: "800",
  },
});
