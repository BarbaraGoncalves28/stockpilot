import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { logout as logoutRequest, type AuthUser } from "./authService";

export type { AuthUser };

type AuthContextData = {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  signIn: (
    user: AuthUser,
    accessToken: string,
    refreshToken: string,
  ) => void;
  /** Atualiza os dados do usuário logado (ex.: após editar o perfil). */
  updateUser: (user: AuthUser) => void;
  /** Encerra a sessão no servidor (revoga o refresh token) e localmente. */
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextData | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(
    null,
  );
  const [refreshToken, setRefreshToken] = useState<string | null>(
    null,
  );

  const signIn = useCallback(
    (
      nextUser: AuthUser,
      nextAccessToken: string,
      nextRefreshToken: string,
    ) => {
      setUser(nextUser);
      setAccessToken(nextAccessToken);
      setRefreshToken(nextRefreshToken);
    },
    [],
  );

  const updateUser = useCallback((nextUser: AuthUser) => {
    setUser(nextUser);
  }, []);

  const signOut = useCallback(async () => {
    const token = refreshToken;

    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);

    if (token) {
      // Revogação no servidor é "best effort": a sessão local já foi limpa.
      await logoutRequest(token).catch(() => undefined);
    }
  }, [refreshToken]);

  const value = useMemo(
    () => ({
      user,
      accessToken,
      refreshToken,
      isAuthenticated: Boolean(accessToken && user),
      signIn,
      updateUser,
      signOut,
    }),
    [user, accessToken, refreshToken, signIn, updateUser, signOut],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider.",
    );
  }

  return context;
}
