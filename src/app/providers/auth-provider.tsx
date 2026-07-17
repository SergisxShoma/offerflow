import { PropsWithChildren, createContext, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest, logoutRequest, readStoredSession } from "../../shared/api/auth-api";

type User = {
  email: string;
  name: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

type AuthContextValue = {
  isInitializing: boolean;
  isAuthenticating: boolean;
  isAuthenticated: boolean;
  user: User | null;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    const session = readStoredSession();
    setUser(session);
    setIsInitializing(false);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isInitializing,
      isAuthenticating,
      isAuthenticated: Boolean(user),
      user,
      async login(payload) {
        setIsAuthenticating(true);
        try {
          const nextUser = await loginRequest(payload);
          setUser(nextUser);
        } finally {
          setIsAuthenticating(false);
        }
      },
      async logout() {
        setIsAuthenticating(true);
        try {
          await logoutRequest();
          setUser(null);
        } finally {
          setIsAuthenticating(false);
        }
      },
    }),
    [isAuthenticating, isInitializing, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
