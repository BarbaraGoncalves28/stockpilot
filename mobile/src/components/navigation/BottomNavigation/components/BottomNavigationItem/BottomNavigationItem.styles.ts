import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  icon: {
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 10,
    fontWeight: "500",
    lineHeight: 13,
  },
  activeLabel: {
    color: "#00E599",
    fontWeight: "700",
  },
  inactiveLabel: {
    color: "#8B9BB4",
  },
});
