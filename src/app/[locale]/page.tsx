import { getTranslations, setRequestLocale } from "next-intl/server";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("landing");

  return (
    <main className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <span className="text-xl font-bold">FocusFlow</span>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </nav>
      <section className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{t("title")}</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-300">{t("description")}</p>
          <button
            type="button"
            className="mt-8 rounded-lg bg-violet-600 px-5 py-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            {t("login")}
          </button>
        </div>
        <div
          aria-hidden="true"
          className="h-72 rounded-3xl border border-violet-200 bg-violet-50 dark:border-violet-900 dark:bg-violet-950/40"
        />
      </section>
    </main>
  );
}
