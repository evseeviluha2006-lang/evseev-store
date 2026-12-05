"use client";

import { useState, type FormEvent, type ReactNode } from "react";

export default function AdminLogin({
  title,
  subtitle,
  icon,
  onAuthorized,
}: {
  title: ReactNode;
  subtitle: string;
  icon: ReactNode;
  onAuthorized: (password: string) => void;
}) {
  const [password, setPassword] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();

    if (!password) {
      setError("Введи пароль");
      return;
    }

    setChecking(true);
    setError("");

    try {
      const response = await fetch("/api/admin/auth", {
        headers: { "x-admin-password": password },
        cache: "no-store",
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(data.error || "Неверный пароль");
        return;
      }

      onAuthorized(password);
    } catch {
      setError("Нет связи с сервером. Попробуй ещё раз.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <main className="wrap flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-sm border-t border-ink pt-7">
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow text-muted">EVSEEV / Admin</p>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-ink text-[14px]">
            {icon}
          </span>
        </div>

        <h1 className="display mt-6 text-[clamp(2.4rem,7vw,3.6rem)]">
          {title}
        </h1>

        <p className="mt-4 text-[13px] leading-relaxed text-muted">
          {subtitle}
        </p>

        <form onSubmit={handleLogin} className="mt-8">
          <label className="eyebrow block text-muted" htmlFor="password">
            Пароль
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="field mt-2"
            placeholder="••••••••"
          />

          {error ? (
            <p className="mt-3 text-[11px] uppercase leading-relaxed tracking-[0.14em] text-red-600">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={checking}
            className="mt-7 flex w-full items-center justify-between gap-5 bg-ink px-6 py-4 text-[10px] font-medium uppercase tracking-[0.18em] text-paper transition-colors hover:bg-paper hover:text-ink disabled:opacity-50"
          >
            {checking ? "Проверяю…" : "Войти"}
            <span aria-hidden>→</span>
          </button>
        </form>
      </div>
    </main>
  );
}
