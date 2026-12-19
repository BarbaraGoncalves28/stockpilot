import { Stack } from "expo-router";

import { colors } from "../../../src/theme/colors";

export default function MovementsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: colors.dark.base,
        },
      }}
    />
  );
}
