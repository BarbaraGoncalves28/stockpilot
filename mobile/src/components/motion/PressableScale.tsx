import { ReactNode, useRef } from "react";
import {
  Animated,
  GestureResponderEvent,
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from "react-native";

import { motion } from "../../theme/motion";
import { nativeDriver } from "./useReducedMotion";

type PressableScaleProps = Omit<PressableProps, "style" | "children"> & {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Estilo do Pressable externo (área de toque). */
  containerStyle?: StyleProp<ViewStyle>;
  /** Escala ao pressionar (padrão 0.97). */
  scaleTo?: number;
};

/**
 * Botão/card com feedback tátil: encolhe levemente ao toque e volta com mola.
 */
export function PressableScale({
  children,
  style,
  containerStyle,
  scaleTo = 0.97,
  onPressIn,
  onPressOut,
  disabled,
  ...rest
}: PressableScaleProps) {
  const scale = useRef(new Animated.Value(1)).current;

  function animateTo(value: number, config: { speed: number; bounciness: number }) {
    Animated.spring(scale, {
      toValue: value,
      ...config,
      useNativeDriver: nativeDriver,
    }).start();
  }

  function handlePressIn(event: GestureResponderEvent) {
    if (!disabled) animateTo(scaleTo, motion.spring.press);
    onPressIn?.(event);
  }

  function handlePressOut(event: GestureResponderEvent) {
    animateTo(1, motion.spring.release);
    onPressOut?.(event);
  }

  return (
    <Pressable
      {...rest}
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={containerStyle}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
