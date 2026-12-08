"use client";

import { useHaptic } from "@/app/hooks/useHaptic";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { localeLabels } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";
import { updateUserLanguageAction } from "@/server/users/user.action";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { IoLanguageOutline } from "react-icons/io5";

export function LanguageSelector({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { locale, setLocale, t } = useI18n();
  const { vibrate } = useHaptic();
  const locales: Locale[] = ["pt", "es"];
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function handleChangeLanguage(next: Locale) {
    setLocale(next);
    vibrate("light");
    updateUserLanguageAction({ language: next }).catch(() => {
      /* persistência no banco é best-effort — cookie/localStorage seguem valendo */
    });
    setOpen(false);
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      const target = event.target as Node;
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  if (compact) {
    return (
      <div className={cn("relative inline-flex", className)}>
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={t.login.chooseLanguage}
          onClick={() => setOpen((o) => !o)}
          className="press inline-flex h-11 w-11 items-center justify-center rounded-full bg-card border border-border text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <IoLanguageOutline className="size-5" aria-hidden="true" />
        </button>

        {open && (
          <div
            // biome-ignore lint/a11y/useSemanticElements: custom dropdown with proper ARIA for styling
            ref={dropdownRef}
            role="listbox"
            aria-label={t.login.chooseLanguage}
            tabIndex={-1}
            className="absolute right-0 top-full mt-2 z-50 min-w-[140px] rounded-2xl border border-border bg-card p-2 shadow-[0_16px_44px_-18px_rgba(0,0,0,0.45)] animate-in fade-in-0 zoom-in-95 duration-150 ease-[var(--ease-out)]"
          >
            {locales.map((l) => (
              <button
                key={l}
                type="button"
                // biome-ignore lint/a11y/useSemanticElements: custom option button for styling
                role="option"
                aria-selected={locale === l}
                onClick={() => handleChangeLanguage(l)}
                className={cn(
                  "press flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium transition-colors",
                  locale === l
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <span className="flex-1">{localeLabels[l]}</span>
                {locale === l && (
                  <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <IoLanguageOutline className="size-3.5" aria-hidden="true" />
        {t.user.languagePreference}
      </span>
      <div className="inline-flex w-fit rounded-full border border-border bg-card p-1 shadow-xs">
        {locales.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => handleChangeLanguage(l)}
            aria-pressed={locale === l}
            className={cn(
              "min-h-10 rounded-full px-4 text-sm font-medium transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
              locale === l
                ? "bg-brand text-brand-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {localeLabels[l]}
          </button>
        ))}
      </div>
    </div>
  );
}
