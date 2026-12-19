import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../theme/colors";
import { FadeIn } from "./FadeIn";
import { nativeDriver, useReducedMotion } from "./useReducedMotion";

type BrandLoaderProps = {
  title?: string;
  description?: string;
};

/**
 * Tela de carregamento com a marca: anel neon girando + halo pulsante.
 */
export function BrandLoader({ title, description }: BrandLoaderProps) {
  const reduced = useReducedMotion();
  const spin = useRef(new Animated.Value(0)).current;
  const halo = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduced) return;

    const spinLoop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1100,
        easing: Easing.linear,
        useNativeDriver: nativeDriver,
      }),
    );

    const haloLoop = Animated.loop(
      Animated.timing(halo, {
        toValue: 1,
        duration: 1600,
        easing: Easing.out(Easing.quad),
        useNativeDriver: nativeDriver,
      }),
    );

    spinLoop.start();
    haloLoop.start();

    return () => {
      spinLoop.stop();
      haloLoop.stop();
    };
  }, [halo, reduced, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.container}>
      <FadeIn from="scale" style={styles.mark}>
        <Animated.View
          style={[
            styles.halo,
            {
              opacity: halo.interpolate({
                inputRange: [0, 1],
                outputRange: [0.5, 0],
              }),
              transform: [
                {
                  scale: halo.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1.6],
                  }),
                },
              ],
            },
          ]}
        />

        <Animated.View style={[styles.ring, { transform: [{ rotate }] }]} />

        <View style={styles.core}>
          <Ionicons name="paper-plane" size={22} color={colors.neon.green} />
        </View>
      </FadeIn>

      {title ? (
        <FadeIn index={1}>
          <Text style={styles.title}>{title}</Text>
        </FadeIn>
      ) : null}

      {description ? (
        <FadeIn index={2}>
          <Text style={styles.description}>{description}</Text>
        </FadeIn>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: colors.dark.base,
  },

  mark: {
    width: 76,
    height: 76,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },

  halo: {
    position: "absolute",
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.glass.green,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 153, 0.35)",
  },

  ring: {
    position: "absolute",
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2.5,
    borderColor: "rgba(0, 229, 153, 0.12)",
    borderTopColor: colors.neon.green,
    borderRightColor: colors.neon.green,
  },

  core: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.dark.card,
    borderWidth: 1,
    borderColor: colors.dark.border,
  },

  title: {
    color: colors.text.primary,
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },

  description: {
    maxWidth: 280,
    marginTop: 8,
    color: colors.text.secondary,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
  },
});
