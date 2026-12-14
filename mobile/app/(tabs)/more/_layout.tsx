import { Stack } from "expo-router";

import { AppNavbar } from "../../../src/components/navigation/AppNavbar";

export default function MoreLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        header: () => <AppNavbar />,
      }}
    />
  );
}
