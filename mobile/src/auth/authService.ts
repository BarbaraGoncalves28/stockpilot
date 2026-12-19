import { apiFetch } from "../api/client";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: string;
  is_active: boolean;
  avatar_url?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type LoginResponse = {
  access_token: string;
  refresh_token: string;
  user: AuthUser;
};

export type RegisterResponse = AuthUser;

export async function login(
  email: string,
  password: string,
): Promise<LoginResponse> {
  const response = await apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail ??
        data.message ??
        "Não foi possível entrar.",
    );
  }

  return data as LoginResponse;
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<RegisterResponse> {
  const response = await apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      name,
      email,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail ??
        data.message ??
        "Não foi possível criar sua conta.",
    );
  }

  return data as RegisterResponse;
}

async function readError(response: Response, fallback: string) {
  try {
    const data = await response.json();
    const detail = data?.detail;

    if (typeof detail === "string") return translateAuthError(detail);
    if (Array.isArray(detail) && detail[0]?.msg) {
      return translateAuthError(String(detail[0].msg));
    }

    return data?.message ?? fallback;
  } catch {
    return fallback;
  }
}

const authErrorMessages: Record<string, string> = {
  "User with this email already exists.": "Já existe uma conta com este e-mail.",
  "Current password is incorrect.": "A senha atual está incorreta.",
  "New password must be different from the current one.":
    "A nova senha precisa ser diferente da atual.",
};

function translateAuthError(message: string) {
  const clean = message.replace(/^Value error, /, "");
  return authErrorMessages[clean] ?? clean;
}

export async function getMe(accessToken: string): Promise<AuthUser> {
  const response = await apiFetch("/auth/me", { accessToken });

  if (!response.ok) {
    throw new Error(
      await readError(response, "Não foi possível carregar seu perfil."),
    );
  }

  return (await response.json()) as AuthUser;
}

export async function updateProfile(
  accessToken: string,
  data: { name?: string; email?: string },
): Promise<AuthUser> {
  const response = await apiFetch("/auth/me", {
    method: "PATCH",
    accessToken,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(
      await readError(response, "Não foi possível salvar seu perfil."),
    );
  }

  return (await response.json()) as AuthUser;
}

export async function changePassword(
  accessToken: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  const response = await apiFetch("/auth/me/password", {
    method: "POST",
    accessToken,
    body: JSON.stringify({
      current_password: currentPassword,
      new_password: newPassword,
    }),
  });

  if (!response.ok) {
    throw new Error(
      await readError(response, "Não foi possível alterar sua senha."),
    );
  }
}

export async function updateAvatar(
  accessToken: string,
  avatar: string,
): Promise<AuthUser> {
  const response = await apiFetch("/auth/me/avatar", {
    method: "PUT",
    accessToken,
    body: JSON.stringify({ avatar }),
  });

  if (!response.ok) {
    throw new Error(
      await readError(response, "Não foi possível atualizar sua foto."),
    );
  }

  return (await response.json()) as AuthUser;
}

export async function removeAvatar(accessToken: string): Promise<AuthUser> {
  const response = await apiFetch("/auth/me/avatar", {
    method: "DELETE",
    accessToken,
  });

  if (!response.ok) {
    throw new Error(
      await readError(response, "Não foi possível remover sua foto."),
    );
  }

  return (await response.json()) as AuthUser;
}

export async function logout(refreshToken: string): Promise<void> {
  await apiFetch("/auth/logout", {
    method: "POST",
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
}
