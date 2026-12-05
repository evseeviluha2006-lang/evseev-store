"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AdminLogin from "../_components/AdminLogin";
import AdminTabs from "../_components/AdminTabs";
import { THREADS_POSTS, type ThreadsPost } from "@/lib/threads-posts";

const STORAGE_KEY = "evseev-admin-password";
const PUBLISHED_KEY = "evseev-threads-published";
const EDITS_KEY = "evseev-threads-edits";

type Filter = "all" | "pending" | "published";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "pending", label: "В очереди" },
  { value: "published", label: "Опубликовано" },
];

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStored(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // приватный режим или переполнение — просто не сохраняем
  }
}

function legacyCopy(text: string) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.focus();
  area.select();
  document.execCommand("copy");
  area.remove();
}

export default function ThreadsAdminPage() {
  const [ready, setReady] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [published, setPublished] = useState<string[]>([]);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState<Filter>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copiedTimer = useRef<number | undefined>(undefined);

  const verify = useCallback(async (value: string) => {
    try {
      const response = await fetch("/api/admin/auth", {
        headers: { "x-admin-password": value },
        cache: "no-store",
      });

      if (!response.ok) {
        sessionStorage.removeItem(STORAGE_KEY);
        return;
      }

      setAuthorized(true);
    } catch {
      // сети нет — оставляем экран входа
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    const savedPassword = sessionStorage.getItem(STORAGE_KEY);

    queueMicrotask(() => {
      setPublished(readStored<string[]>(PUBLISHED_KEY, []));
      setEdits(readStored<Record<string, string>>(EDITS_KEY, {}));

      if (savedPassword) {
        void verify(savedPassword);
      } else {
        setReady(true);
      }
    });
  }, [verify]);

  useEffect(() => {
    return () => window.clearTimeout(copiedTimer.current);
  }, []);

  const handleAuthorized = (password: string) => {
    sessionStorage.setItem(STORAGE_KEY, password);
    setAuthorized(true);
  };

  const logout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAuthorized(false);
    setEditingId(null);
    setFilter("all");
  };

  const persistPublished = (next: string[]) => {
    setPublished(next);
    writeStored(PUBLISHED_KEY, next);
  };

  const persistEdits = (next: Record<string, string>) => {
    setEdits(next);
    writeStored(EDITS_KEY, next);
  };

  const textFor = (post: ThreadsPost) => edits[post.id] ?? post.text;

  const copyPost = async (post: ThreadsPost) => {
    const text = textFor(post);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        legacyCopy(text);
      }

      setCopiedId(post.id);
      window.clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      legacyCopy(text);
      setCopiedId(post.id);
      window.clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const togglePublished = (id: string) => {
    persistPublished(
      published.includes(id)
        ? published.filter((item) => item !== id)
        : [...published, id]
    );
  };

  const startEdit = (post: ThreadsPost) => {
    setEditingId(post.id);
    setDraft(textFor(post));
  };

  const saveEdit = (post: ThreadsPost) => {
    const value = draft.trim();
    if (!value) return;

    const next = { ...edits };
    if (value === post.text) delete next[post.id];
    else next[post.id] = value;

    persistEdits(next);
    setEditingId(null);
  };

  const resetEdit = (post: ThreadsPost) => {
    const next = { ...edits };
    delete next[post.id];
    persistEdits(next);
    setDraft(post.text);
  };

  const resetAllEdits = () => {
    persistEdits({});
    setDraft("");
    setEditingId(null);
  };

  const visible = useMemo(
    () =>
      THREADS_POSTS.filter((post) => {
        if (filter === "all") return true;
        if (filter === "published") return published.includes(post.id);
        return !published.includes(post.id);
      }),
    [filter, published]
  );

  const counts = useMemo(
    () => ({
      all: THREADS_POSTS.length,
      pending: THREADS_POSTS.filter((post) => !published.includes(post.id))
        .length,
      published: THREADS_POSTS.filter((post) => published.includes(post.id))
        .length,
    }),
    [published]
  );

  if (!ready) {
    return (
      <main className="wrap flex min-h-[70vh] items-center justify-center py-16">
        <p className="eyebrow text-muted">Загружаю…</p>
      </main>
    );
  }

  if (!authorized) {
    return (
      <AdminLogin
        title={
          <>
            ПОСТЫ
            <br />В THREADS
          </>
        }
        subtitle="Введи пароль администратора, чтобы открыть очередь постов для Threads."
        icon="◎"
        onAuthorized={handleAuthorized}
      />
    );
  }

  return (
    <main className="wrap py-10 md:py-14">
      <AdminTabs />

      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink pb-6">
        <div>
          <p className="eyebrow text-muted">EVSEEV / Admin</p>
          <h1 className="display mt-3 text-[clamp(2.4rem,6vw,4.6rem)]">
            THREADS
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="eyebrow text-muted">Постов</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.12em]">
              {counts.all} · {counts.published} опубл.
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="border border-line px-4 py-3 text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-ink hover:text-ink"
          >
            Выйти
          </button>
        </div>
      </div>

      <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-muted">
        Черновики в голосе бренда. Правь текст, копируй в один тап и публикуй в
        Threads. Статусы и правки хранятся в этом браузере.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              className={`border px-4 py-2.5 text-[9px] uppercase tracking-[0.16em] transition-colors ${
                filter === option.value
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {option.label} {counts[option.value]}
            </button>
          ))}
        </div>

        {Object.keys(edits).length > 0 ? (
          <button
            type="button"
            onClick={resetAllEdits}
            className="text-[9px] uppercase tracking-[0.16em] text-muted underline underline-offset-4 transition-colors hover:text-ink"
          >
            Сбросить правки
          </button>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 border border-dashed border-line px-6 py-12 text-center text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted">
          {filter === "published"
            ? "Пока ничего не отмечено как опубликованное"
            : "Все посты опубликованы"}
        </p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((post) => {
            const isPublished = published.includes(post.id);
            const isEditing = editingId === post.id;

            return (
              <article
                key={post.id}
                className="flex flex-col gap-4 border border-line p-4 md:p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-ink px-2 py-1 text-[8px] font-medium uppercase tracking-[0.16em]">
                    {post.kind}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.14em] text-muted">
                    {post.topic}
                  </span>
                  {isPublished ? (
                    <span className="ml-auto text-[8px] uppercase tracking-[0.14em] text-muted">
                      опубликован
                    </span>
                  ) : null}
                </div>

                {isEditing ? (
                  <div className="flex flex-col gap-3">
                    <textarea
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      rows={8}
                      className="w-full resize-y border border-line bg-transparent p-3 text-[14px] leading-relaxed outline-none focus:border-ink"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => saveEdit(post)}
                        disabled={!draft.trim()}
                        className="flex-1 border border-ink bg-ink px-4 py-3 text-[9px] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-paper hover:text-ink disabled:opacity-40"
                      >
                        Сохранить
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="border border-line px-4 py-3 text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-ink hover:text-ink"
                      >
                        Отмена
                      </button>
                      {edits[post.id] ? (
                        <button
                          type="button"
                          onClick={() => resetEdit(post)}
                          className="border border-line px-4 py-3 text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-ink hover:text-ink"
                        >
                          Сбросить
                        </button>
                      ) : null}
                    </div>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap break-words text-[14px] leading-relaxed">
                    {textFor(post)}
                  </p>
                )}

                {!isEditing ? (
                  <div className="mt-auto flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void copyPost(post)}
                      className="flex-1 border border-ink bg-ink px-4 py-3 text-[9px] font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-paper hover:text-ink"
                    >
                      {copiedId === post.id ? "Скопировано ✓" : "Копировать"}
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePublished(post.id)}
                      className="border border-line px-4 py-3 text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      {isPublished ? "Вернуть" : "Опубликовано"}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(post)}
                      aria-label="Править текст"
                      className="border border-line px-3 py-3 text-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      ✎
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {copiedId ? "Текст скопирован" : ""}
      </span>
    </main>
  );
}
