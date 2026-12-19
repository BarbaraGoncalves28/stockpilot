import { ReactNode, useEffect, useRef, useState } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "../../theme/colors";
import { motion } from "../../theme/motion";
import { nativeDriver } from "../motion";

type SheetProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  /** "bottom" desliza de baixo (action sheet); "center" aparece com zoom (diálogo). */
  variant?: "bottom" | "center";
};

/**
 * Base animada para diálogos e action sheets (backdrop com fade + conteúdo com mola).
 */
export function Sheet({
  visible,
  onClose,
  children,
  variant = "bottom",
}: SheetProps) {
  const insets = useSafeAreaInsets();
  const progress = useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.spring(progress, {
        toValue: 1,
        ...motion.spring.gentle,
        useNativeDriver: nativeDriver,
      }).start();
      return;
    }

    Animated.timing(progress, {
      toValue: 0,
      duration: motion.duration.fast,
      useNativeDriver: nativeDriver,
    }).start(({ finished }) => {
      if (finished) setMounted(false);
    });
  }, [progress, visible]);

  if (!mounted) return null;

  const contentTransform =
    variant === "bottom"
      ? [
          {
            translateY: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [320, 0],
            }),
          },
        ]
      : [
          {
            scale: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0.9, 1],
            }),
          },
        ];

  return (
    <Modal
      transparent
      visible={mounted}
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View
        style={[
          styles.root,
          variant === "bottom" ? styles.rootBottom : styles.rootCenter,
        ]}
      >
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            styles.backdrop,
            { opacity: progress },
          ]}
        >
          <Pressable
            accessibilityLabel="Fechar"
            style={StyleSheet.absoluteFill}
            onPress={onClose}
          />
        </Animated.View>

        <Animated.View
          style={[
            variant === "bottom" ? styles.bottomCard : styles.centerCard,
            variant === "bottom" && {
              paddingBottom: Math.max(insets.bottom, 16) + 8,
            },
            {
              opacity: variant === "center" ? progress : 1,
              transform: contentTransform,
            },
          ]}
        >
          {variant === "bottom" ? <View style={styles.handle} /> : null}
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  rootBottom: {
    justifyContent: "flex-end",
  },

  rootCenter: {
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  backdrop: {
    backgroundColor: "rgba(2, 6, 12, 0.72)",
  },

  bottomCard: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingTop: 10,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: colors.dark.card,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: colors.dark.border,
  },

  centerCard: {
    width: "100%",
    maxWidth: 380,
    padding: 22,
    borderRadius: 22,
    backgroundColor: colors.dark.card,
    borderWidth: 1,
    borderColor: colors.dark.border,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 40,
    elevation: 20,
  },

  handle: {
    alignSelf: "center",
    width: 42,
    height: 4,
    borderRadius: 2,
    marginBottom: 14,
    backgroundColor: colors.dark.borderStrong,
  },
});
