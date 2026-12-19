import { ReactNode, useEffect, useRef } from "react";
import { Animated, StyleProp, ViewStyle } from "react-native";

import { motion } from "../../theme/motion";
import { nativeDriver, useReducedMotion } from "./useReducedMotion";

type FadeInDirection = "up" | "down" | "left" | "right" | "scale" | "none";

type FadeInProps = {
  children?: ReactNode;
  /** Posição na sequência — gera o efeito cascata (stagger). */
  index?: number;
  delay?: number;
  duration?: number;
  from?: FadeInDirection;
  distance?: number;
  style?: StyleProp<ViewStyle>;
  pointerEvents?: "auto" | "none" | "box-none" | "box-only";
};

/**
 * Entrada suave (opacidade + deslocamento) para cards, seções e listas.
 */
export function FadeIn({
  children,
  index = 0,
  delay = 0,
  duration = motion.duration.entrance,
  from = "up",
  distance = 18,
  style,
  pointerEvents,
}: FadeInProps) {
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: reduced ? 1 : duration,
      delay: reduced ? 0 : delay + (index < 10 ? index * motion.stagger : 0),
      easing: motion.easing.out,
      useNativeDriver: nativeDriver,
    });

    animation.start();

    return () => animation.stop();
  }, [delay, duration, index, progress, reduced]);

  const offset = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [distance, 0],
  });

  const negativeOffset = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-distance, 0],
  });

  const transform = (() => {
    switch (from) {
      case "up":
        return [{ translateY: offset }];
      case "down":
        return [{ translateY: negativeOffset }];
      case "left":
        return [{ translateX: negativeOffset }];
      case "right":
        return [{ translateX: offset }];
      case "scale":
        return [
          {
            scale: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0.94, 1],
            }),
          },
        ];
      default:
        return [];
    }
  })();

  return (
    <Animated.View
      pointerEvents={pointerEvents}
      style={[style, { opacity: progress, transform }]}
    >
      {children}
    </Animated.View>
  );
}
