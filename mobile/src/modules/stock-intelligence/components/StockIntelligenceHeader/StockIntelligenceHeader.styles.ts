import { StyleSheet } from "react-native";

const ui = {
  green: "#00E599",
  text: "#FFFFFF",
  muted: "#8B9BB4",
  card: "#0D1520",
  border: "#1E2A3B",
};

export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: ui.card,
    borderWidth: 1,
    borderColor: ui.border,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
    color: ui.green,
  },
  title: {
    marginTop: 3,
    fontSize: 23,
    lineHeight: 29,
    fontWeight: "800",
    color: ui.text,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 19,
    color: ui.muted,
  },
});
