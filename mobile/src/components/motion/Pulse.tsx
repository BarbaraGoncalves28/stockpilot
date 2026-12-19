import { ReactNode, useEffect, useRef } from "react";
import { Animated, StyleProp, ViewStyle } from "react-native";

import { nativeDriver, useReducedMotion } from "./useReducedMotion";

type PulseProps = {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  minOpacity?: number;
  maxScale?: number;
  duration?: number;
};

/**
 * Pulsação contínua e sutil — indicadores ao vivo, alertas e loaders.
 */
export function Pulse({
  children,
  style,
  minOpacity = 0.45,
  maxScale = 1,
  duration = 1100,
}: PulseProps) {
  const reduced = useReducedMotion();
  const value = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduced) {
      value.setValue(0);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(value, {
          toValue: 1,
          duration,
          useNativeDriver: nativeDriver,
        }),
        Animated.timing(value, {
          toValue: 0,
          duration,
          useNativeDriver: nativeDriver,
        }),
      ]),
    );

    loop.start();

    return () => loop.stop();
  }, [duration, reduced, value]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: value.interpolate({
            inputRange: [0, 1],
            outputRange: [1, minOpacity],
          }),
          transform: [
            {
              scale: value.interpolate({
                inputRange: [0, 1],
                outputRange: [1, maxScale],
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
