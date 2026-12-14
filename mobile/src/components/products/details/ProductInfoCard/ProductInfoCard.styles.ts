import { StyleSheet } from "react-native";

export const infoCardStyles = StyleSheet.create({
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
    backgroundColor: "#0D1520",
    borderWidth: 0.6,
    borderColor: "#1E2A3B",
    borderRadius: 14,
    padding: 16,
    paddingTop: 14,
    gap: 12,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  informationRow: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
  },
  informationColumn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minWidth: 0,
    paddingHorizontal: 12,
  },
  firstColumn: {
    paddingLeft: 27,
  },
  supplierColumn: {
    flex: 1.15,
  },
  statusColumn: {
    flex: 0.9,
  },
  columnIcon: {
    width: 27,
    alignItems: "center",
    justifyContent: "center",
  },
  columnText: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  label: {
    color: "#8B9BB4",
    fontSize: 13,
    fontWeight: "400",
  },
  value: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
  },
  verticalDivider: {
    width: 1,
    height: 32,
    backgroundColor: "#29445C",
  },
  statusIndicator: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(0,229,153,0.35)",
    backgroundColor: "rgba(0,229,153,0.10)",
    alignItems: "center",
    justifyContent: "center",
  },
  statusDot: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: "#00E599",
  },
  statusActive: {
    color: "#00E599",
    fontSize: 15,
    fontWeight: "700",
  },
  statusInactive: {
    color: "#FF3366",
    fontSize: 15,
    fontWeight: "700",
  },
});


