import { StyleSheet } from "react-native";
import { palette } from "./ProductDetails.styles";

export const actionStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    width: "100%",
  },
  actionButton: {
    flex: 1,
    minWidth: 0,
    height: 34,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 6,
    borderRadius: 10,
    borderWidth: 1,
    backgroundColor: "transparent",
  },
  editButton: {
    backgroundColor: "rgba(0,229,153,0.16)",
    borderColor: palette.green,
  },
  deactivateButton: {
    backgroundColor: "rgba(255,51,102,0.16)",
    borderColor: palette.red,
  },
  restoreButton: {
    backgroundColor: "rgba(0,229,153,0.16)",
    borderColor: palette.green,
  },
  actionText: {
    fontSize: 10,
    fontWeight: "600",
    includeFontPadding: false,
  },
  editText: {
    color: palette.green,
  },
  dangerText: {
    color: palette.red,
  },
  restoreText: {
    color: palette.green,
  },
  disabled: {
    opacity: 0.5,
  },
});


