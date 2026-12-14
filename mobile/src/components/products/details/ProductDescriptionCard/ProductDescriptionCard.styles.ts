import { StyleSheet } from "react-native";

export const descriptionStyles = StyleSheet.create({
    accent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
    backgroundColor: "#00E599",
    borderTopLeftRadius: 14,
    borderBottomLeftRadius: 14,
  },container: {
    overflow: "hidden",
    backgroundColor: "#0D1520",
    borderWidth: 0.6,
    borderColor: "#1E2A3B",
    borderRadius: 14,
    padding: 16,
    gap: 14,
  },
  description: {
    color: "#8B9BB4",
    fontSize: 13,
    lineHeight: 21,
  },
});

