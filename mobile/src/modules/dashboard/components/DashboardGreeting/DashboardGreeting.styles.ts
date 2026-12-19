import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    minHeight: 104,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: "rgba(0, 209, 255, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(0, 209, 255, 0.35)",
    borderRadius: 18,
    overflow: "hidden",
  },

  glow: {
    position: "absolute",
    top: -90,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(0, 209, 255, 0.08)",
  },

  content: {
    flex: 1,
    minWidth: 0,
  },

  liveRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 6,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#00E599",
  },

  liveText: {
    color: "#8B9BB4",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  subtitle: {
    color: "#8B9BB4",
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },

  badge: {
    width: 46,
    height: 46,
    marginLeft: 12,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 209, 255, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(0, 209, 255, 0.35)",
  },
});
