import { useEffect, useRef, useState } from "react";
import { Animated, StyleProp, Text, TextProps, TextStyle } from "react-native";

import { motion } from "../../theme/motion";
import { useReducedMotion } from "./useReducedMotion";

type AnimatedNumberProps = Omit<TextProps, "children"> & {
  value: number;
  duration?: number;
  delay?: number;
  format?: (value: number) => string;
  style?: StyleProp<TextStyle>;
};

const defaultFormat = (value: number) =>
  Math.round(value).toLocaleString("pt-BR");

/**
 * Número que "conta" até o valor final — dá vida aos indicadores.
 */
export function AnimatedNumber({
  value,
  duration = motion.duration.counter,
  delay = 0,
  format = defaultFormat,
  style,
  ...textProps
}: AnimatedNumberProps) {
  const reduced = useReducedMotion();
  const animated = useRef(new Animated.Value(0)).current;
  const current = useRef(0);
  const formatRef = useRef(format);
  formatRef.current = format;
  const [display, setDisplay] = useState(() => format(reduced ? value : 0));

  useEffect(() => {
    const id = animated.addListener(({ value: next }) => {
      current.current = next;
      setDisplay(formatRef.current(next));
    });

    return () => animated.removeListener(id);
  }, [animated]);

  useEffect(() => {
    if (!Number.isFinite(value)) {
      setDisplay(formatRef.current(0));
      return;
    }

    if (reduced) {
      animated.setValue(value);
      return;
    }

    animated.setValue(current.current);

    const animation = Animated.timing(animated, {
      toValue: value,
      duration,
      delay,
      easing: motion.easing.out,
      // Valores de texto não podem usar o driver nativo
      useNativeDriver: false,
    });

    animation.start();

    return () => animation.stop();
  }, [animated, delay, duration, reduced, value]);

  return (
    <Text {...textProps} style={style}>
      {display}
    </Text>
  );
}
