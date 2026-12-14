import { StyleSheet } from "react-native";

export const movementsStyles = StyleSheet.create({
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#092337",
    marginLeft: 8,
  },
  link: {
    color: "#00E599",
    fontSize: 10,
    fontWeight: "600",
  },
  separator: {
    height: 1,
    backgroundColor: "#1E2A3B",
  },
  emptyText: {
    color: "#8B9BB4",
    fontSize: 12,
    textAlign: "center",
    paddingVertical: 12,
  },
  movementsInner: {
    borderWidth: 1,
    borderColor: "#1E2A3B",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 10,
  },
  movement: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  movementIcon: {
    width: 53,
    height: 53,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  movementSymbol: {
    fontSize: 18,
    fontWeight: "700",
  },
  movementInfo: {
    flex: 1,
    gap: 4,
  },
  movementTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  movementDate: {
    color: "#8B9BB4",
    fontSize: 11,
  },
  movementAmount: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "right",
  },
});

