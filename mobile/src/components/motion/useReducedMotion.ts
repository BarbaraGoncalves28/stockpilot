import { useEffect, useState } from "react";
import { AccessibilityInfo, Platform } from "react-native";

export const nativeDriver = Platform.OS !== "web";

let cached = false;

/**
 * Respeita a preferência de acessibilidade "Reduzir movimento".
 * Quando ativa, as animações são encurtadas para transições instantâneas.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(cached);

  useEffect(() => {
    let mounted = true;

    AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => {
        cached = value;
        if (mounted) setReduced(value);
      })
      .catch(() => undefined);

    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      (value) => {
        cached = value;
        setReduced(value);
      },
    );

    return () => {
      mounted = false;
      subscription?.remove?.();
    };
  }, []);

  return reduced;
}
