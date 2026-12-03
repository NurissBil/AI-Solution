"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

export function ThemeSwitcher() {
  const t = useTranslations("landing");
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700"
      aria-label={t("toggleTheme")}
      disabled={!mounted}
    >
      {!mounted
        ? t("theme")
        : resolvedTheme === "dark"
          ? t("lightTheme")
          : t("darkTheme")}
    </button>
  );
}
