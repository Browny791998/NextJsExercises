"use client";

import { createContext, use, useState } from "react";

type Theme = "light" | "dark";

// Context created outside the component so the reference is stable
const ThemeContext = createContext<Theme>("light");

// use(Context) can be called inside an if-block — useContext() cannot.
// This lets you skip reading the context entirely when the data isn't needed.
function ThemedBox({ visible }: { visible: boolean }) {
  if (!visible) {
    return (
      <p className="text-sm text-zinc-400 dark:text-zinc-500">
        Box hidden —{" "}
        <code className="font-mono">use(ThemeContext)</code> was skipped
        (impossible with <code className="font-mono">useContext</code>).
      </p>
    );
  }

  // Conditional call — only reached when visible === true
  const theme = use(ThemeContext);

  return (
    <div
      className={`rounded-xl p-5 text-sm font-medium transition-colors ${
        theme === "dark"
          ? "bg-zinc-900 text-zinc-50 border border-zinc-700"
          : "bg-zinc-100 text-zinc-900 border border-zinc-200"
      }`}
    >
      <p>
        <code className="font-mono">use(ThemeContext)</code> returned:{" "}
        <strong>{theme}</strong>
      </p>
      <p className="mt-1 text-xs opacity-60">
        Toggle the theme or hide the box above to see conditional behaviour.
      </p>
    </div>
  );
}

export default function ThemeDemo() {
  const [theme, setTheme] = useState<Theme>("light");
  const [visible, setVisible] = useState(true);

  return (
    <ThemeContext.Provider value={theme}>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            className="rounded-full bg-zinc-900 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Switch to {theme === "light" ? "dark" : "light"}
          </button>
          <button
            onClick={() => setVisible((v) => !v)}
            className="rounded-full border border-zinc-300 px-4 py-1.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            {visible ? "Hide box" : "Show box"}
          </button>
        </div>

        <ThemedBox visible={visible} />
      </div>
    </ThemeContext.Provider>
  );
}
