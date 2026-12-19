import { useEffect, useRef } from "react";
import { Animated, DimensionValue, StyleProp, ViewStyle } from "react-native";

import { colors } from "../../theme/colors";
import { nativeDriver, useReducedMotion } from "./useReducedMotion";

type SkeletonProps = {
  width?: DimensionValue;
  height?: DimensionValue;
  radius?: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * Placeholder animado (shimmer) para conteúdo em carregamento.
 */
export function Skeleton({
  width = "100%",
  height = 14,
  radius = 8,
  style,
}: SkeletonProps) {
  const reduced = useReducedMotion();
  const value = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduced) return;

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(value, {
          toValue: 1,
          duration: 750,
          useNativeDriver: nativeDriver,
        }),
        Animated.timing(value, {
          toValue: 0,
          duration: 750,
          useNativeDriver: nativeDriver,
        }),
      ]),
    );

    loop.start();

    return () => loop.stop();
  }, [reduced, value]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: colors.dark.cardHover,
          opacity: value.interpolate({
            inputRange: [0, 1],
            outputRange: [0.55, 1],
          }),
        },
        style,
      ]}
    />
  );
}
