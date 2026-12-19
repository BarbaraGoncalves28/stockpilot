import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { AuthProvider } from "../src/auth/AuthContext";
import { NotificationsProvider } from "../src/modules/notifications/NotificationsContext";
import { colors } from "../src/theme/colors";
import { setupWebDocument } from "../src/theme/webDocument";

setupWebDocument();

export default function RootLayout() {
  return (
    <AuthProvider>
      <NotificationsProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "fade",
            animationDuration: 280,
            contentStyle: {
              backgroundColor: colors.dark.base,
            },
          }}
        >
          <Stack.Screen
            name="profile"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="notifications"
            options={{ animation: "slide_from_bottom" }}
          />
        </Stack>
      </NotificationsProvider>
    </AuthProvider>
  );
}
