import { StyleSheet } from "react-native";

import { colors } from "../../theme/colors";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.dark.base,
    overflow: "hidden",
  },

  content: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingBottom: 48,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 8,
    paddingBottom: 18,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.dark.card,
    borderWidth: 1,
    borderColor: colors.dark.border,
  },


  screenTitle: {
    color: colors.text.primary,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  hero: {
    alignItems: "center",
    paddingTop: 28,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 153, 0.3)",
    backgroundColor: "rgba(0, 229, 153, 0.05)",
    overflow: "hidden",
  },

  heroGlow: {
    position: "absolute",
    top: -120,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(0, 229, 153, 0.08)",
  },

  avatarWrapper: {
    width: 112,
    height: 112,
    alignItems: "center",
    justifyContent: "center",
  },

  avatarHalo: {
    position: "absolute",
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 153, 0.35)",
  },

  avatarBadge: {
    position: "absolute",
    right: 2,
    bottom: 2,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neon.green,
    borderWidth: 3,
    borderColor: colors.dark.base,
  },

  avatarLoading: {
    position: "absolute",
    width: 104,
    height: 104,
    borderRadius: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(5, 11, 20, 0.6)",
  },

  heroName: {
    marginTop: 16,
    color: colors.text.primary,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.4,
    textAlign: "center",
  },

  heroEmail: {
    marginTop: 4,
    color: colors.text.secondary,
    fontSize: 14,
    textAlign: "center",
  },

  heroMeta: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 14,
  },

  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },

  pillText: {
    fontSize: 12,
    fontWeight: "700",
  },

  section: {
    marginTop: 22,
    padding: 18,
    borderRadius: 22,
    backgroundColor: colors.dark.card,
    borderWidth: 1,
    borderColor: colors.dark.border,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },

  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  sectionTitle: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: "800",
  },

  sectionDescription: {
    marginTop: 2,
    color: colors.text.secondary,
    fontSize: 12,
    lineHeight: 17,
  },

  fieldGroup: {
    marginBottom: 14,
  },

  fieldLabel: {
    marginBottom: 7,
    color: colors.text.secondary,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  field: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.dark.border,
    backgroundColor: colors.dark.input,
  },

  fieldFocused: {
    borderColor: colors.neon.green,
    backgroundColor: "rgba(0, 229, 153, 0.05)",
    shadowColor: colors.neon.green,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 3,
  },

  fieldError: {
    borderColor: colors.neon.red,
  },

  fieldErrorText: {
    marginTop: 6,
    color: colors.neon.red,
    fontSize: 12,
  },

  input: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    color: colors.text.primary,
    fontSize: 14,
    outlineWidth: 0,
  },

  strength: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: -4,
    marginBottom: 14,
  },

  strengthTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
    backgroundColor: colors.dark.border,
  },

  strengthBar: {
    height: "100%",
    borderRadius: 3,
  },

  strengthLabel: {
    width: 82,
    textAlign: "right",
    fontSize: 12,
    fontWeight: "700",
  },

  primaryButton: {
    height: 50,
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neon.green,
    shadowColor: colors.neon.green,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 6,
  },

  primaryButtonDisabled: {
    opacity: 0.4,
    shadowOpacity: 0,
    elevation: 0,
  },

  primaryButtonText: {
    color: colors.dark.base,
    fontSize: 15,
    fontWeight: "800",
  },

  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },

  menuRowText: {
    flex: 1,
  },

  menuRowTitle: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: "700",
  },

  menuRowDescription: {
    marginTop: 2,
    color: colors.text.secondary,
    fontSize: 12,
  },

  divider: {
    height: 1,
    backgroundColor: colors.dark.border,
  },

  logoutButton: {
    height: 52,
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 51, 102, 0.5)",
    backgroundColor: "rgba(255, 51, 102, 0.08)",
  },

  logoutText: {
    color: colors.neon.red,
    fontSize: 15,
    fontWeight: "800",
  },

  version: {
    marginTop: 18,
    color: colors.text.muted,
    fontSize: 12,
    textAlign: "center",
  },
});
