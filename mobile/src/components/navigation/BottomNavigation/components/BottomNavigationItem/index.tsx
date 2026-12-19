import { useEffect, useRef } from "react";
import { Animated, Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { nativeDriver } from "../../../../motion";
import { motion } from "../../../../../theme/motion";
import { styles } from "./BottomNavigationItem.styles";

type BottomNavigationItemProps = {
  label: string;
  icon: string;
  activeIcon: string;
  focused: boolean;
  onPress: () => void;
  onLongPress: () => void;
};

export function BottomNavigationItem({
  label,
  icon,
  activeIcon,
  focused,
  onPress,
  onLongPress,
}: BottomNavigationItemProps) {
  const color = focused ? "#00E599" : "#8B9BB4";
  const active = useRef(new Animated.Value(focused ? 1 : 0)).current;
  const press = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(active, {
      toValue: focused ? 1 : 0,
      ...motion.spring.release,
      useNativeDriver: nativeDriver,
    }).start();
  }, [active, focused]);

  function animatePress(toValue: number) {
    Animated.spring(press, {
      toValue,
      ...(toValue < 1 ? motion.spring.press : motion.spring.release),
      useNativeDriver: nativeDriver,
    }).start();
  }

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: focused }}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => animatePress(0.9)}
      onPressOut={() => animatePress(1)}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.icon,
          {
            transform: [
              { scale: press },
              {
                translateY: active.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -1],
                }),
              },
              {
                scale: active.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 1.12],
                }),
              },
            ],
          },
        ]}
      >
        <Ionicons
          name={(focused ? activeIcon : icon) as any}
          size={21}
          color={color}
        />
      </Animated.View>

      <Text
        numberOfLines={1}
        style={[
          styles.label,
          focused ? styles.activeLabel : styles.inactiveLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
