import { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../theme/colors";
import { FadeIn, PressableScale } from "../motion";
import { Sheet } from "./Sheet";

export type ActionSheetOption = {
  key: string;
  label: string;
  description?: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  destructive?: boolean;
  onPress: () => void;
};

type ActionSheetProps = {
  visible: boolean;
  title: string;
  options: ActionSheetOption[];
  onClose: () => void;
};

export function ActionSheet({
  visible,
  title,
  options,
  onClose,
}: ActionSheetProps) {
  return (
    <Sheet visible={visible} onClose={onClose}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.list}>
        {options.map((option, index) => {
          const color = option.destructive
            ? colors.neon.red
            : colors.neon.green;

          return (
            <FadeIn key={option.key} index={index} distance={10}>
              <PressableScale
                accessibilityRole="button"
                style={styles.option}
                onPress={() => {
                  onClose();
                  option.onPress();
                }}
              >
                <View
                  style={[
                    styles.optionIcon,
                    { backgroundColor: `${color}14` },
                  ]}
                >
                  <Ionicons name={option.icon} size={20} color={color} />
                </View>

                <View style={styles.optionText}>
                  <Text
                    style={[
                      styles.optionLabel,
                      option.destructive && { color: colors.neon.red },
                    ]}
                  >
                    {option.label}
                  </Text>

                  {option.description ? (
                    <Text style={styles.optionDescription}>
                      {option.description}
                    </Text>
                  ) : null}
                </View>
              </PressableScale>
            </FadeIn>
          );
        })}
      </View>

      <PressableScale
        accessibilityRole="button"
        style={styles.cancel}
        onPress={onClose}
      >
        <Text style={styles.cancelText}>Cancelar</Text>
      </PressableScale>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.text.primary,
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 12,
    paddingHorizontal: 4,
  },

  list: {
    gap: 8,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.dark.input,
    borderWidth: 1,
    borderColor: colors.dark.border,
  },

  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  optionText: {
    flex: 1,
  },

  optionLabel: {
    color: colors.text.primary,
    fontSize: 15,
    fontWeight: "700",
  },

  optionDescription: {
    marginTop: 2,
    color: colors.text.secondary,
    fontSize: 12,
  },

  cancel: {
    height: 50,
    marginTop: 12,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.dark.border,
  },

  cancelText: {
    color: colors.text.secondary,
    fontSize: 14,
    fontWeight: "700",
  },
});
