"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const t = useTranslations("ui");
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard unavailable: the mailto link still works */
        }
      }}
      aria-label={copied ? t("copied") : t("copy")}
      title={copied ? t("copied") : t("copy")}
      className="grid size-11 shrink-0 place-items-center rounded-full border border-alabaster/20 text-alabaster/80 transition-colors duration-300 hover:border-alabaster/50 hover:text-alabaster"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" strokeWidth={1.6} />}
      <span className="sr-only" aria-live="polite">
        {copied ? t("copied") : ""}
      </span>
    </button>
  );
}
