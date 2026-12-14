import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  riskGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  riskCard: {
    width: "47.5%",
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#0D1520",
    borderWidth: 1,
    borderColor: "#1E2A3B",
  },
  riskIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  riskValue: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  riskLabel: {
    marginTop: 2,
    fontSize: 12,
    color: "#8B9BB4",
  },
});
