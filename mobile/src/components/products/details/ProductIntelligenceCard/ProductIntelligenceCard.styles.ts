import { StyleSheet } from "react-native";

export const intelligenceStyles = StyleSheet.create({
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
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    gap: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 30,
  },

  titleContainer: {
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flexShrink: 1,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  detailsButton: {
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

  metrics: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 78,
  },

  riskColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 0,
    alignSelf: "stretch",
    transform: [{ translateY: -12 }],
    paddingLeft: 43,
  },

  gauge: {
    width: 100,
    height: 64,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  gaugeSegment: {
    position: "absolute",
    width: 8,
    height: 13,
    borderRadius: 5,
  },

  gaugeIcon: {
    position: "absolute",
    bottom: 0,
  },

  metricVisual: {
    width: 100,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
  },
  metricColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    minWidth: 0,
    transform: [{ translateY: -12 }],
  },

  divider: {
    width: 1,
    height: 32,
    backgroundColor: "#29445C",
    marginHorizontal: 7,
  },

  metricLabel: {
    color: "#AAB9D0",
    fontSize: 11,
    fontWeight: "400",
    textAlign: "center",
  },

  riskValue: {
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center",
  },

  metricValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
  },

  daysValue: {
    color: "#FFC400",
  },
});

