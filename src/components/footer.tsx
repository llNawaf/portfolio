import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { pick, profile, type Locale } from "@/content/site";
import { container } from "./ui";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations("ui");
  return (
    <footer className="pb-10">
      <div className={`${container} flex flex-col gap-4 border-t border-line pt-8 text-[13.5px] text-ink-faint sm:flex-row sm:items-center sm:justify-between`}>
        <p>
          © {new Date().getFullYear()} {pick(profile.name, locale)} · {t("builtWith")}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
          {t("backToTop")}
          <ArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  );
}
