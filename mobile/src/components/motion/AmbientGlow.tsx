import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";

import { nativeDriver, useReducedMotion } from "./useReducedMotion";

type Orb = {
  color: string;
  size: number;
  top?: number | `${number}%`;
  left?: number | `${number}%`;
  right?: number | `${number}%`;
  bottom?: number | `${number}%`;
};

const defaultOrbs: Orb[] = [
  { color: "0, 229, 153", size: 320, top: -120, left: -140 },
  { color: "0, 209, 255", size: 280, bottom: -110, right: -130 },
];

/**
 * Halos de luz neon que respiram lentamente atrás do conteúdo.
 * Feito com círculos concêntricos translúcidos (sem dependência de blur).
 */
export function AmbientGlow({ orbs = defaultOrbs }: { orbs?: Orb[] }) {
  const reduced = useReducedMotion();
  const breath = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduced) return;

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, {
          toValue: 1,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: nativeDriver,
        }),
        Animated.timing(breath, {
          toValue: 0,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: nativeDriver,
        }),
      ]),
    );

    loop.start();

    return () => loop.stop();
  }, [breath, reduced]);

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.clip]}>
      {orbs.map((orb, index) => {
        const { color, size, ...position } = orb;

        return (
          <Animated.View
            key={index}
            style={[
              styles.orb,
              position,
              {
                width: size,
                height: size,
                opacity: breath.interpolate({
                  inputRange: [0, 1],
                  outputRange: index % 2 === 0 ? [0.75, 1] : [1, 0.7],
                }),
                transform: [
                  {
                    scale: breath.interpolate({
                      inputRange: [0, 1],
                      outputRange: index % 2 === 0 ? [1, 1.08] : [1.06, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            {[1, 0.72, 0.46].map((ratio, layer) => (
              <View
                key={layer}
                style={{
                  position: "absolute",
                  width: size * ratio,
                  height: size * ratio,
                  borderRadius: (size * ratio) / 2,
                  backgroundColor: `rgba(${color}, ${0.035 + layer * 0.025})`,
                }}
              />
            ))}
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  clip: {
    overflow: "hidden",
  },

  orb: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
});
