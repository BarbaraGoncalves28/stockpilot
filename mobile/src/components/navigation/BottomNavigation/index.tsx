import { useEffect, useRef, useState } from "react";
import { Animated, LayoutChangeEvent, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomTabBarProps } from "expo-router/build/react-navigation/bottom-tabs/types";

import { nativeDriver } from "../../motion";
import { motion } from "../../../theme/motion";
import { useBottomNavigation } from "./hooks/useBottomNavigation";
import { BottomNavigationItem } from "./components/BottomNavigationItem";
import { CONTAINER_PADDING, styles } from "./BottomNavigation.styles";

export function BottomNavigation(props: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { items } = useBottomNavigation(props);
  const [width, setWidth] = useState(0);

  const activeIndex = Math.max(
    items.findIndex((item) => item.focused),
    0,
  );
  const hasActive = items.some((item) => item.focused);

  const position = useRef(new Animated.Value(activeIndex)).current;

  useEffect(() => {
    Animated.spring(position, {
      toValue: activeIndex,
      ...motion.spring.gentle,
      useNativeDriver: nativeDriver,
    }).start();
  }, [activeIndex, position]);

  const itemWidth = items.length > 0
    ? (width - CONTAINER_PADDING * 2) / items.length
    : 0;

  function handleLayout(event: LayoutChangeEvent) {
    setWidth(event.nativeEvent.layout.width);
  }

  return (
    <View
      onLayout={handleLayout}
      style={[
        styles.container,
        { bottom: Math.max(insets.bottom, 6) },
      ]}
    >
      {itemWidth > 0 && hasActive ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.activePill,
            {
              width: itemWidth - 8,
              transform: [
                {
                  translateX: Animated.multiply(position, itemWidth),
                },
              ],
            },
          ]}
        >
          <View style={styles.activeLine} />
        </Animated.View>
      ) : null}

      {items.map((item) => (
        <BottomNavigationItem
          key={item.key}
          label={item.label}
          icon={item.icon}
          activeIcon={item.activeIcon}
          focused={item.focused}
          onPress={item.onPress}
          onLongPress={item.onLongPress}
        />
      ))}
    </View>
  );
}
