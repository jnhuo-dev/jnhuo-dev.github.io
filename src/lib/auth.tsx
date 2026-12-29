import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { firebaseReady } from "./firebase-config";
import type { StringKey } from "./i18n";

export type Account = { name: string; email: string; photo?: string };

/** off: Firebase 설정 전, loading: 확인 중, out: 로그아웃, in: 로그인, failed: Firebase를 불러오지 못함 */
type Status = "off" | "loading" | "out" | "in" | "failed";

type AuthContextValue = {
  status: Status;
  account: Account | null;
  error: StringKey | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>(firebaseReady ? "loading" : "off");
  const [account, setAccount] = useState<Account | null>(null);
  const [error, setError] = useState<StringKey | null>(null);
  // 누른 순간 바로 창을 열어야 브라우저가 막지 않으므로, Firebase는 미리 불러 둔다.
  const firebase = useRef<typeof import("./firebase") | null>(null);

  useEffect(() => {
    if (!firebaseReady) return;
    let cancelled = false;
    let stop: (() => void) | undefined;

    import("./firebase")
      .then((module) => {
        if (cancelled) return;
        firebase.current = module;
        stop = module.watchUser((user) => {
          setAccount(user ? { name: user.displayName ?? "", email: user.email ?? "", photo: user.photoURL ?? undefined } : null);
          setStatus(user ? "in" : "out");
        });
      })
      .catch((cause) => {
        console.error(cause);
        if (!cancelled) setStatus("failed");
      });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  const run = useCallback(async (action: () => Promise<void> | undefined) => {
    setError(null);
    try {
      await action();
    } catch (cause) {
      const key = errorKey(cause);
      if (key) {
        console.error(cause);
        setError(key);
      }
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      account,
      error,
      login: () => run(() => firebase.current?.openGoogleLogin()),
      logout: () => run(() => firebase.current?.logout()),
    }),
    [status, account, error, run],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}

function errorKey(cause: unknown): StringKey | null {
  const code = cause instanceof Error && "code" in cause ? cause.code : undefined;
  switch (code) {
    // 사용자가 스스로 창을 닫은 것은 오류가 아니다.
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return null;
    case "auth/popup-blocked":
      return "login_error_popup";
    case "auth/unauthorized-domain":
      return "login_error_domain";
    case "auth/operation-not-allowed":
    case "auth/configuration-not-found":
      return "login_error_provider";
    default:
      return "login_error";
  }
}
