import { Stack } from "expo-router";

import { AppNavbar } from "../../../src/components/navigation/AppNavbar";
import { colors } from "../../../src/theme/colors";

export default function MoreLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        header: () => <AppNavbar />,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: colors.dark.base,
        },
      }}
    />
  );
}
