"use client";

import { useState, useRef } from "react";

// ── Types ────────────────────────────────────────────────────────────────────

type LogEntry = { text: string; kind: "chunk" | "done" | "error" };

type SseData = { message: string; progress: number };
type SseEntry = { event: string; data: SseData };

// ── Shared UI ────────────────────────────────────────────────────────────────

function Log({ entries }: { entries: LogEntry[] }) {
  return (
    <div className="mt-3 max-h-48 overflow-y-auto rounded-lg bg-zinc-950 p-3 font-mono text-xs">
      {entries.map((e, i) => (
        <p
          key={i}
          className={
            e.kind === "done"
              ? "text-emerald-400"
              : e.kind === "error"
                ? "text-red-400"
                : "text-zinc-300"
          }
        >
          {e.text}
        </p>
      ))}
    </div>
  );
}

function Button({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="mt-3 rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-40 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
    >
      {children}
    </button>
  );
}

// ── Demo 1: Basic chunk stream ────────────────────────────────────────────────

function ChunkDemo() {
  const [log, setLog] = useState<LogEntry[]>([]);
  const [busy, setBusy] = useState(false);

  async function start() {
    setLog([]);
    setBusy(true);
    try {
      const res = await fetch("/api/stream");
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          setLog((p) => [...p, { text: "✓ Stream closed", kind: "done" }]);
          break;
        }
        setLog((p) => [
          ...p,
          { text: decoder.decode(value).trimEnd(), kind: "chunk" },
        ]);
      }
    } catch (e) {
      setLog((p) => [...p, { text: String(e), kind: "error" }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
        Basic chunk stream
      </h3>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        <code className="font-mono">GET /api/stream</code> — 10 text chunks,
        300 ms apart. Uses{" "}
        <code className="font-mono">ReadableStream</code> +{" "}
        <code className="font-mono">res.body.getReader()</code>.
      </p>
      <Button onClick={start} disabled={busy}>
        {busy ? "Streaming…" : "Start stream"}
      </Button>
      {log.length > 0 && <Log entries={log} />}
    </section>
  );
}

// ── Demo 2: Server-Sent Events ────────────────────────────────────────────────

function SseDemo() {
  const [events, setEvents] = useState<SseEntry[]>([]);
  const [busy, setBusy] = useState(false);
  const esRef = useRef<EventSource | null>(null);

  function connect() {
    setEvents([]);
    setBusy(true);

    const es = new EventSource("/api/stream/sse");
    esRef.current = es;

    const types = ["status", "progress", "done", "error"] as const;

    types.forEach((type) => {
      es.addEventListener(type, (e: MessageEvent) => {
        const data: SseData = JSON.parse(e.data);
        setEvents((p) => [...p, { event: type, data }]);

        if (type === "done" || type === "error") {
          es.close();
          setBusy(false);
        }
      });
    });

    es.onerror = () => {
      es.close();
      setBusy(false);
    };
  }

  function disconnect() {
    esRef.current?.close();
    setBusy(false);
  }

  const logEntries: LogEntry[] = events.map((e) => ({
    text: `[${e.event}] ${e.data.message} (${e.data.progress}%)`,
    kind: e.event === "done" ? "done" : e.event === "error" ? "error" : "chunk",
  }));

  const latestProgress =
    events.length > 0 ? events[events.length - 1].data.progress : 0;

  return (
    <section className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
        Server-Sent Events
      </h3>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        <code className="font-mono">GET /api/stream/sse</code> — named events
        over <code className="font-mono">text/event-stream</code>. Uses the
        browser <code className="font-mono">EventSource</code> API.
      </p>

      <div className="mt-3 flex gap-2">
        <Button onClick={connect} disabled={busy}>
          {busy ? "Connected…" : "Connect"}
        </Button>
        {busy && (
          <button
            onClick={disconnect}
            className="mt-3 rounded-full border border-zinc-300 px-4 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300"
          >
            Disconnect
          </button>
        )}
      </div>

      {events.length > 0 && (
        <>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${latestProgress}%` }}
            />
          </div>
          <Log entries={logEntries} />
        </>
      )}
    </section>
  );
}

// ── Demo 3 & 4: CSV downloads ─────────────────────────────────────────────────

function DownloadDemo() {
  return (
    <section className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
        Streaming file downloads
      </h3>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        Neither file is loaded into memory. The browser receives data as it is
        generated / read.
      </p>

      <div className="mt-4 space-y-3">
        <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Generated CSV — 50 000 rows
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">
            <code className="font-mono">GET /api/stream/download</code> —
            rows are enqueued one at a time via{" "}
            <code className="font-mono">ReadableStream</code>
          </p>
          <a
            href="/api/stream/download"
            download
            className="mt-2 inline-block rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900"
          >
            Download data.csv
          </a>
        </div>

        <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900">
          <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
            File stream — FileHandle.readableWebStream()
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">
            <code className="font-mono">GET /api/stream/file</code> — reads{" "}
            <code className="font-mono">data/sample.csv</code> via a Node.js
            file descriptor, no full load
          </p>
          <a
            href="/api/stream/file"
            download
            className="mt-2 inline-block rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900"
          >
            Download sample.csv
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function StreamRoutesPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Streaming in Route Handlers
      </h1>
      <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400">
        Route Handlers stream raw responses via the Web Streams API — no React,
        no Suspense. Useful for Server-Sent Events, large file generation, or
        any response where data should arrive progressively.
      </p>

      <div className="space-y-6">
        <ChunkDemo />
        <SseDemo />
        <DownloadDemo />
      </div>
    </main>
  );
}
