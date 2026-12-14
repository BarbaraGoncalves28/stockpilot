import { StyleSheet } from "react-native";

export const valuesStyles = StyleSheet.create({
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
    padding: 12,
    paddingHorizontal: 16,
    gap: 8,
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
  },  valuesRow: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 40,
  },
  valueColumn: {
    flex: 1,
    justifyContent: "center",
    gap: 3,
    paddingLeft: 35,
    minWidth: 0,
  },
  unitColumn: {
    flex: 0.85,
    justifyContent: "center",
    alignItems: "center",
    gap: 3,
    minWidth: 0,
  },
  unitLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  verticalDivider: {
    width: 1,
    height: 32,
    backgroundColor: "#29445C",
    marginHorizontal: 10,
  },
  columnLabel: {
    color: "#AAB9D0",
    fontSize: 11,
    fontWeight: "400",
  },
  columnValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  // Mantidos para compatibilidade com DetailRow
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  rowLabel: {
    color: "#8B9BB4",
    fontSize: 13,
    flex: 1,
  },
  rowValue: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
    textAlign: "right",
    flex: 1,
  },
  separator: {
    height: 1,
    backgroundColor: "#1E2A3B",
  },
});

