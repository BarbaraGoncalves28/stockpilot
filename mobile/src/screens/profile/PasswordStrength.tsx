import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";

import { colors } from "../../theme/colors";
import { motion } from "../../theme/motion";
import { styles } from "./profile.styles";

export function getPasswordStrength(password: string) {
  if (!password) return 0;

  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  return Math.min(score, 4);
}

const levels = [
  { label: "Muito fraca", color: colors.neon.red },
  { label: "Fraca", color: colors.neon.red },
  { label: "Razoável", color: colors.neon.yellow },
  { label: "Boa", color: colors.neon.blue },
  { label: "Forte", color: colors.neon.green },
];

/**
 * Barra animada que mostra a força da nova senha.
 */
export function PasswordStrength({ password }: { password: string }) {
  const score = getPasswordStrength(password);
  const level = levels[score];
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: password ? (score + 1) / levels.length : 0,
      duration: motion.duration.base,
      easing: motion.easing.out,
      useNativeDriver: false,
    }).start();
  }, [password, progress, score]);

  if (!password) return null;

  return (
    <View style={styles.strength}>
      <View style={styles.strengthTrack}>
        <Animated.View
          style={[
            styles.strengthBar,
            {
              backgroundColor: level.color,
              width: progress.interpolate({
                inputRange: [0, 1],
                outputRange: ["0%", "100%"],
              }),
            },
          ]}
        />
      </View>

      <Text style={[styles.strengthLabel, { color: level.color }]}>
        {level.label}
      </Text>
    </View>
  );
}
