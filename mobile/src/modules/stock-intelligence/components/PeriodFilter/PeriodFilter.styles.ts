import { StyleSheet } from "react-native";

const ui = {
  green: "#00E599",
  text: "#FFFFFF",
  muted: "#8B9BB4",
  input: "#0B131E",
};

export const styles = StyleSheet.create({
  periodSection: {
    marginBottom: 22,
    alignItems: "flex-start",
  },

  sectionLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  sectionIcon: {
    marginRight: 10,
  },

  sectionLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: ui.text,
  },

  periodRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 7,
    backgroundColor: "transparent",
    borderWidth: 0,
    overflow: "visible",
  },

  periodButton: {
    height: 51,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 21,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#176078",
    backgroundColor: "rgba(5, 17, 29, 0.85)",
  },

  periodButtonLast: {
    borderRightWidth: 1,
  },

  periodButtonActive: {
    backgroundColor: "rgba(0, 229, 153, 0.17)",
    borderColor: ui.green,
    shadowColor: ui.green,
    shadowOpacity: 0.25,
    shadowRadius: 9,
    elevation: 4,
  },

  periodButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: ui.muted,
  },

  periodButtonTextActive: {
    color: ui.green,
    fontWeight: "800",
  },
});
