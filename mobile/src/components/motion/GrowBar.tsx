import { useEffect, useRef } from "react";
import { Animated, StyleProp, ViewStyle } from "react-native";

import { motion } from "../../theme/motion";
import { useReducedMotion } from "./useReducedMotion";

type GrowBarProps = {
  height: number;
  delay?: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * Barra de gráfico que "cresce" da base até o valor final.
 */
export function GrowBar({ height, delay = 0, style }: GrowBarProps) {
  const reduced = useReducedMotion();
  const value = useRef(new Animated.Value(reduced ? height : 0)).current;

  useEffect(() => {
    if (reduced) {
      value.setValue(height);
      return;
    }

    const animation = Animated.timing(value, {
      toValue: height,
      duration: 700,
      delay,
      easing: motion.easing.out,
      useNativeDriver: false,
    });

    animation.start();

    return () => animation.stop();
  }, [delay, height, reduced, value]);

  return <Animated.View style={[style, { height: value }]} />;
}
