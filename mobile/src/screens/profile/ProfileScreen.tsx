import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import { useAuth } from "../../auth/AuthContext";
import {
  changePassword,
  getMe,
  removeAvatar,
  updateAvatar,
  updateProfile,
} from "../../auth/authService";
import {
  AmbientGlow,
  FadeIn,
  Floating,
  PressableScale,
  Pulse,
} from "../../components/motion";
import {
  ActionSheet,
  ConfirmDialog,
  Toast,
  UserAvatar,
  type ActionSheetOption,
  type ToastState,
} from "../../components/ui";
import { pickAvatar, type AvatarSource } from "../../modules/profile/pickAvatar";
import { colors } from "../../theme/colors";
import { ProfileField } from "./ProfileField";
import { PasswordStrength } from "./PasswordStrength";
import { styles } from "./profile.styles";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatMemberSince(value?: string) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("pt-BR", {
    month: "short",
    year: "numeric",
  });
}

export default function ProfileScreen() {
  const { user, accessToken, updateUser, signOut } = useAuth();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  const [avatarMenu, setAvatarMenu] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [logoutDialog, setLogoutDialog] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const showToast = useCallback(
    (type: "success" | "error", message: string) => {
      setToast({ id: Date.now(), type, message });
    },
    [],
  );

  const hideToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!accessToken) {
      router.replace("/");
      return;
    }

    // Sincroniza com o servidor (ex.: foto atualizada em outro aparelho).
    getMe(accessToken)
      .then((fresh) => {
        updateUser(fresh);
        setName(fresh.name);
        setEmail(fresh.email);
      })
      .catch(() => undefined);
  }, [accessToken, updateUser]);

  const trimmedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  const nameError =
    trimmedName.length > 0 && trimmedName.length < 2
      ? "O nome precisa ter pelo menos 2 caracteres."
      : undefined;

  const emailError =
    normalizedEmail.length > 0 && !EMAIL_PATTERN.test(normalizedEmail)
      ? "Informe um e-mail válido."
      : undefined;

  const profileDirty =
    !!user &&
    (trimmedName !== user.name || normalizedEmail !== user.email);

  const canSaveProfile =
    profileDirty &&
    trimmedName.length >= 2 &&
    EMAIL_PATTERN.test(normalizedEmail) &&
    !savingProfile;

  const newPasswordError =
    newPassword.length > 0 && newPassword.length < 8
      ? "A nova senha precisa ter pelo menos 8 caracteres."
      : undefined;

  const confirmError =
    confirmPassword.length > 0 && confirmPassword !== newPassword
      ? "As senhas não coincidem."
      : undefined;

  const canSavePassword =
    currentPassword.length > 0 &&
    newPassword.length >= 8 &&
    confirmPassword === newPassword &&
    !savingPassword;

  async function handleSaveProfile() {
    if (!accessToken || !user || !canSaveProfile) return;

    try {
      setSavingProfile(true);

      const payload: { name?: string; email?: string } = {};
      if (trimmedName !== user.name) payload.name = trimmedName;
      if (normalizedEmail !== user.email) payload.email = normalizedEmail;

      const updated = await updateProfile(accessToken, payload);

      updateUser(updated);
      setName(updated.name);
      setEmail(updated.email);
      showToast("success", "Perfil atualizado com sucesso.");
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Não foi possível salvar.",
      );
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangePassword() {
    if (!accessToken || !canSavePassword) return;

    try {
      setSavingPassword(true);
      await changePassword(accessToken, currentPassword, newPassword);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showToast("success", "Senha alterada com sucesso.");
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Não foi possível alterar.",
      );
    } finally {
      setSavingPassword(false);
    }
  }

  async function handlePickAvatar(source: AvatarSource) {
    if (!accessToken) return;

    try {
      const avatar = await pickAvatar(source);
      if (!avatar) return;

      setAvatarLoading(true);
      const updated = await updateAvatar(accessToken, avatar);

      updateUser(updated);
      showToast("success", "Foto de perfil atualizada.");
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Não foi possível usar a foto.",
      );
    } finally {
      setAvatarLoading(false);
    }
  }

  async function handleRemoveAvatar() {
    if (!accessToken) return;

    try {
      setAvatarLoading(true);
      const updated = await removeAvatar(accessToken);

      updateUser(updated);
      showToast("success", "Foto de perfil removida.");
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Não foi possível remover.",
      );
    } finally {
      setAvatarLoading(false);
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    await signOut();
    setLoggingOut(false);
    setLogoutDialog(false);
    router.replace("/");
  }

  function handleBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)/dashboard");
    }
  }

  const avatarOptions = useMemo<ActionSheetOption[]>(() => {
    const options: ActionSheetOption[] = [
      {
        key: "library",
        label: "Escolher da galeria",
        description: "Use uma foto que já está no aparelho.",
        icon: "images-outline",
        onPress: () => handlePickAvatar("library"),
      },
    ];

    if (Platform.OS !== "web") {
      options.push({
        key: "camera",
        label: "Tirar foto",
        description: "Abra a câmera e faça uma nova foto.",
        icon: "camera-outline",
        onPress: () => handlePickAvatar("camera"),
      });
    }

    if (user?.avatar_url) {
      options.push({
        key: "remove",
        label: "Remover foto",
        description: "Voltar a exibir suas iniciais.",
        icon: "trash-outline",
        destructive: true,
        onPress: handleRemoveAvatar,
      });
    }

    return options;
  }, [user?.avatar_url, accessToken]);

  if (!user || !accessToken) {
    return (
      <View style={[styles.screen, { alignItems: "center", justifyContent: "center" }]}>
        <ActivityIndicator color={colors.neon.green} />
      </View>
    );
  }

  const isAdmin = user.role === "ADMIN";
  const memberSince = formatMemberSince(user.created_at);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <AmbientGlow />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <FadeIn from="down" distance={10} style={styles.topBar}>
            <PressableScale
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              onPress={handleBack}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
            </PressableScale>

            <View>
              <Text style={styles.screenTitle}>Meu perfil</Text>
            </View>
          </FadeIn>

          <FadeIn from="scale" index={1} style={styles.hero}>
            <View pointerEvents="none" style={styles.heroGlow} />

            <Floating distance={4} duration={3000}>
              <PressableScale
                accessibilityRole="button"
                accessibilityLabel="Alterar foto de perfil"
                onPress={() => setAvatarMenu(true)}
                disabled={avatarLoading}
                scaleTo={0.94}
                style={styles.avatarWrapper}
              >
                <Pulse
                  minOpacity={0.2}
                  maxScale={1.08}
                  duration={1600}
                  style={styles.avatarHalo}
                />

                <UserAvatar
                  name={user.name}
                  avatarUrl={user.avatar_url}
                  size={104}
                />

                {avatarLoading ? (
                  <View style={styles.avatarLoading}>
                    <ActivityIndicator color={colors.neon.green} />
                  </View>
                ) : null}

                <View style={styles.avatarBadge}>
                  <Ionicons name="camera" size={16} color={colors.dark.base} />
                </View>
              </PressableScale>
            </Floating>

            <Text style={styles.heroName}>{user.name}</Text>
            <Text style={styles.heroEmail}>{user.email}</Text>

            <View style={styles.heroMeta}>
              <View
                style={[
                  styles.pill,
                  {
                    borderColor: isAdmin
                      ? "rgba(157, 78, 221, 0.5)"
                      : "rgba(0, 209, 255, 0.45)",
                    backgroundColor: isAdmin
                      ? colors.glass.purple
                      : colors.glass.blue,
                  },
                ]}
              >
                <Ionicons
                  name={isAdmin ? "shield-checkmark" : "person"}
                  size={13}
                  color={isAdmin ? colors.neon.purple : colors.neon.blue}
                />
                <Text
                  style={[
                    styles.pillText,
                    { color: isAdmin ? "#C08BF0" : colors.neon.blue },
                  ]}
                >
                  {isAdmin ? "Administrador" : "Usuário"}
                </Text>
              </View>

              {memberSince ? (
                <View
                  style={[
                    styles.pill,
                    {
                      borderColor: colors.dark.border,
                      backgroundColor: colors.dark.input,
                    },
                  ]}
                >
                  <Ionicons
                    name="calendar-outline"
                    size={13}
                    color={colors.text.secondary}
                  />
                  <Text style={[styles.pillText, { color: colors.text.secondary }]}>
                    Membro desde {memberSince}
                  </Text>
                </View>
              ) : null}
            </View>
          </FadeIn>

          <FadeIn index={2} style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: colors.glass.green }]}>
                <Ionicons name="person-outline" size={20} color={colors.neon.green} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>Dados pessoais</Text>
                <Text style={styles.sectionDescription}>
                  Como você aparece no StockPilot.
                </Text>
              </View>
            </View>

            <ProfileField
              label="Nome completo"
              icon="person-outline"
              value={name}
              onChangeText={setName}
              placeholder="Seu nome"
              autoCapitalize="words"
              error={nameError}
            />

            <ProfileField
              label="E-mail"
              icon="mail-outline"
              value={email}
              onChangeText={setEmail}
              placeholder="voce@empresa.com"
              keyboardType="email-address"
              autoCapitalize="none"
              error={emailError}
            />

            <PressableScale
              accessibilityRole="button"
              disabled={!canSaveProfile}
              onPress={handleSaveProfile}
              style={[
                styles.primaryButton,
                !canSaveProfile && styles.primaryButtonDisabled,
              ]}
            >
              {savingProfile ? (
                <ActivityIndicator color={colors.dark.base} />
              ) : (
                <>
                  <Ionicons name="checkmark-circle" size={19} color={colors.dark.base} />
                  <Text style={styles.primaryButtonText}>Salvar alterações</Text>
                </>
              )}
            </PressableScale>
          </FadeIn>

          <FadeIn index={3} style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: colors.glass.blue }]}>
                <Ionicons name="lock-closed-outline" size={20} color={colors.neon.blue} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>Segurança</Text>
                <Text style={styles.sectionDescription}>
                  Use uma senha forte e exclusiva.
                </Text>
              </View>
            </View>

            <ProfileField
              label="Senha atual"
              icon="key-outline"
              value={currentPassword}
              onChangeText={setCurrentPassword}
              placeholder="Digite sua senha atual"
              autoCapitalize="none"
              password
            />

            <ProfileField
              label="Nova senha"
              icon="lock-closed-outline"
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="Mínimo de 8 caracteres"
              autoCapitalize="none"
              password
              error={newPasswordError}
            />

            <PasswordStrength password={newPassword} />

            <ProfileField
              label="Confirmar nova senha"
              icon="shield-checkmark-outline"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Repita a nova senha"
              autoCapitalize="none"
              password
              error={confirmError}
            />

            <PressableScale
              accessibilityRole="button"
              disabled={!canSavePassword}
              onPress={handleChangePassword}
              style={[
                styles.primaryButton,
                { backgroundColor: colors.neon.blue, shadowColor: colors.neon.blue },
                !canSavePassword && styles.primaryButtonDisabled,
              ]}
            >
              {savingPassword ? (
                <ActivityIndicator color={colors.dark.base} />
              ) : (
                <>
                  <Ionicons name="key" size={18} color={colors.dark.base} />
                  <Text style={styles.primaryButtonText}>Alterar senha</Text>
                </>
              )}
            </PressableScale>
          </FadeIn>

          <FadeIn index={4} style={styles.section}>
            <PressableScale
              accessibilityRole="button"
              scaleTo={0.98}
              onPress={() => router.push("/notifications")}
              style={styles.menuRow}
            >
              <View style={[styles.sectionIcon, { backgroundColor: colors.glass.yellow }]}>
                <Ionicons name="notifications-outline" size={20} color={colors.neon.yellow} />
              </View>
              <View style={styles.menuRowText}>
                <Text style={styles.menuRowTitle}>Notificações</Text>
                <Text style={styles.menuRowDescription}>
                  Alertas de estoque e movimentações recentes.
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.text.muted} />
            </PressableScale>

            <View style={styles.divider} />

            <PressableScale
              accessibilityRole="button"
              scaleTo={0.98}
              onPress={() => router.push("/(tabs)/more/intelligence")}
              style={styles.menuRow}
            >
              <View style={[styles.sectionIcon, { backgroundColor: colors.glass.purple }]}>
                <Ionicons name="analytics-outline" size={20} color={colors.neon.purple} />
              </View>
              <View style={styles.menuRowText}>
                <Text style={styles.menuRowTitle}>Inteligência de estoque</Text>
                <Text style={styles.menuRowDescription}>
                  Consumo médio e previsão de reposição.
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.text.muted} />
            </PressableScale>
          </FadeIn>

          <FadeIn index={5}>
            <PressableScale
              accessibilityRole="button"
              onPress={() => setLogoutDialog(true)}
              style={styles.logoutButton}
            >
              <Ionicons name="log-out-outline" size={20} color={colors.neon.red} />
              <Text style={styles.logoutText}>Sair da conta</Text>
            </PressableScale>

            <Text style={styles.version}>StockPilot · Gestão inteligente de estoque</Text>
          </FadeIn>
        </ScrollView>
      </KeyboardAvoidingView>

      <ActionSheet
        visible={avatarMenu}
        title="Foto de perfil"
        options={avatarOptions}
        onClose={() => setAvatarMenu(false)}
      />

      <ConfirmDialog
        visible={logoutDialog}
        tone="danger"
        icon="log-out-outline"
        title="Sair da conta?"
        message="Você precisará entrar novamente com seu e-mail e senha para acessar o StockPilot."
        confirmLabel="Sair"
        cancelLabel="Cancelar"
        loading={loggingOut}
        onConfirm={handleLogout}
        onCancel={() => setLogoutDialog(false)}
      />

      <Toast toast={toast} onHide={hideToast} />
    </SafeAreaView>
  );
}
