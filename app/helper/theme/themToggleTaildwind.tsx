"use client";

import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useSyncExternalStore } from "react";
import { useTheme } from "./themeProvider";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export const ThemeToggleTaildwind = () => {
  const { theme, toggleTheme } = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (!mounted) {
    return (
      <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Dark Mode"
      type="button"
      className="
        group relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500
        bg-slate-100 text-slate-600 hover:bg-slate-200
        dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700
      ">
      {theme === "dark" ? (
        <SunIcon
          height={24}
          width={24}
          className="transition-transform duration-500 group-hover:rotate-90 text-amber-400"
        />
      ) : (
        <MoonIcon
          height={24}
          width={24}
          className="transition-transform duration-500 group-hover:-rotate-12"
        />
      )}
    </button>
  );
};
