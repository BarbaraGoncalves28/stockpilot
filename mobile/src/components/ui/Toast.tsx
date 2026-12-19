import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "../../theme/colors";
import { motion } from "../../theme/motion";
import { nativeDriver } from "../motion";

export type ToastState = {
  id: number;
  type: "success" | "error";
  message: string;
} | null;

type ToastProps = {
  toast: ToastState;
  onHide: () => void;
  duration?: number;
};

/**
 * Aviso flutuante que desce do topo e some sozinho.
 */
export function Toast({ toast, onHide, duration = 2600 }: ToastProps) {
  const insets = useSafeAreaInsets();
  const progress = useRef(new Animated.Value(0)).current;
  const onHideRef = useRef(onHide);
  onHideRef.current = onHide;

  useEffect(() => {
    if (!toast) return;

    progress.setValue(0);

    const animation = Animated.sequence([
      Animated.spring(progress, {
        toValue: 1,
        ...motion.spring.gentle,
        useNativeDriver: nativeDriver,
      }),
      Animated.delay(duration),
      Animated.timing(progress, {
        toValue: 0,
        duration: motion.duration.base,
        useNativeDriver: nativeDriver,
      }),
    ]);

    animation.start(({ finished }) => {
      if (finished) onHideRef.current();
    });

    return () => animation.stop();
  }, [duration, progress, toast]);

  if (!toast) return null;

  const color = toast.type === "success" ? colors.neon.green : colors.neon.red;

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        styles.toast,
        {
          top: insets.top + 12,
          borderColor: `${color}66`,
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [-24, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Ionicons
        name={toast.type === "success" ? "checkmark-circle" : "alert-circle"}
        size={20}
        color={color}
      />
      <Text style={styles.text}>{toast.message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: 16,
    right: 16,
    zIndex: 1000,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: "rgba(13, 21, 32, 0.97)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 12,
  },

  text: {
    flex: 1,
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: "600",
  },
});
