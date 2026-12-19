import { ReactNode, useEffect, useRef } from "react";
import { Animated, Easing, StyleProp, ViewStyle } from "react-native";

import { nativeDriver, useReducedMotion } from "./useReducedMotion";

type FloatingProps = {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  distance?: number;
  duration?: number;
  pointerEvents?: "auto" | "none" | "box-none" | "box-only";
};

/**
 * Flutuação lenta e contínua — dá profundidade a imagens e elementos de destaque.
 */
export function Floating({
  children,
  style,
  distance = 6,
  duration = 2600,
  pointerEvents,
}: FloatingProps) {
  const reduced = useReducedMotion();
  const value = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduced) return;

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(value, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: nativeDriver,
        }),
        Animated.timing(value, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: nativeDriver,
        }),
      ]),
    );

    loop.start();

    return () => loop.stop();
  }, [duration, reduced, value]);

  return (
    <Animated.View
      pointerEvents={pointerEvents}
      style={[
        style,
        {
          transform: [
            {
              translateY: value.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -distance],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
