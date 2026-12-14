import { StyleSheet } from "react-native";

const ui = {
  green: "#00E599",
  yellow: "#FFB800",
  text: "#FFFFFF",
  muted: "#8B9BB4",
  card: "#0D1520",
  border: "#1E2A3B",
};

export const styles = StyleSheet.create({
  heroCard: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 17,
    borderRadius: 24,
    backgroundColor: ui.card,
    borderWidth: 1,
    borderColor: "#176078",
    marginBottom: 22,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  heroIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,229,153,0.10)",
    borderWidth: 1,
    borderColor: ui.green,
    marginRight: 12,
  },
  heroTextContent: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 19,
    lineHeight: 25,
    fontWeight: "800",
    color: ui.text,
  },
  heroDescription: {
    marginTop: 5,
    fontSize: 13,
    lineHeight: 19,
    color: ui.muted,
  },
  heroStats: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 17,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: ui.border,
  },
  heroStat: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 0,
  },
  heroStatTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  heroStatValue: {
    fontSize: 20,
    fontWeight: "800",
    color: ui.text,
  },
  warningValue: {
    color: ui.yellow,
  },
  heroStatLabel: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: "500",
    color: ui.muted,
    textAlign: "center",
  },
  warningLabel: {
    color: ui.yellow,
  },
  statDivider: {
    width: 1,
    height: 54,
    backgroundColor: "#245064",
    marginHorizontal: 4,
  },
});

