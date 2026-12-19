import { StyleSheet } from "react-native";

export const CONTAINER_PADDING = 6;

export const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 10,
    right: 10,
    height: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "rgba(13, 21, 32, 0.96)",
    borderWidth: 1,
    borderColor: "#1E2A3B",
    borderRadius: 24,
    paddingHorizontal: CONTAINER_PADDING,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 16,
  },

  activePill: {
    position: "absolute",
    left: CONTAINER_PADDING + 4,
    top: 6,
    bottom: 6,
    borderRadius: 18,
    backgroundColor: "rgba(0, 229, 153, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(0, 229, 153, 0.22)",
    alignItems: "center",
    overflow: "hidden",
  },

  activeLine: {
    width: 26,
    height: 3,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: "#00E599",
    shadowColor: "#00E599",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
  },
});
