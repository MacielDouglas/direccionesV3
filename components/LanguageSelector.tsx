"use client";

import { Check, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { useHaptic } from "@/app/hooks/useHaptic";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { localeLabels } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { Locale } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";
import { updateUserLanguageAction } from "@/server/users/user.action";

export function LanguageSelector({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { locale, setLocale, t } = useI18n();
  const { vibrate } = useHaptic();
  const router = useRouter();
  const locales: Locale[] = ["pt", "es"];

  function handleChangeLanguage(next: Locale) {
    setLocale(next);
    vibrate("light");
    updateUserLanguageAction({ language: next }).catch(() => {
      /* persistência no banco é best-effort — cookie/localStorage seguem valendo */
    });
    router.refresh();
  }

  const currentLabel = localeLabels[locale];

  if (compact) {
    return (
      <Select
        value={locale}
        onValueChange={handleChangeLanguage}
        aria-label={t.login.chooseLanguage}
      >
        <SelectTrigger
          className={cn(
            "min-w-[40px] h-10 bg-transparent border border-border duration-100 active:scale-[0.98] active:bg-accent",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            "data-[placeholder]:text-muted-foreground",
            className,
          )}
        >
          <SelectValue
            placeholder={
              <span className="flex items-center justify-center">
                <Globe className="size-4" aria-hidden="true" />
              </span>
            }
          />
        </SelectTrigger>
        <SelectContent position="popper" side="bottom" align="end">
          {locales.map((l) => (
            <SelectItem
              key={l}
              value={l}
              className={cn(
                "flex items-center gap-2 px-2 py-1.5 text-sm",
                locale === l && "bg-accent text-accent-foreground",
              )}
            >
              <span className="flex items-center gap-1.5 font-medium">
                {locale === l && <Check className="size-3.5 text-current" aria-hidden="true" />}
                <Globe className="size-3.5" aria-hidden="true" />
                {localeLabels[l]}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  return (
    <Select
      value={locale}
      onValueChange={handleChangeLanguage}
      aria-label={t.user.languagePreference}
    >
      <SelectTrigger
        className={cn(
          "w-fit h-10 bg-transparent border border-border",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "data-[placeholder]:text-muted-foreground",
          className,
        )}
      >
        <SelectValue
          placeholder={
            <span className="flex items-center gap-2 text-sm font-medium">
              <Globe className="size-4" aria-hidden="true" />
              {currentLabel}
            </span>
          }
        />
      </SelectTrigger>
      <SelectContent position="popper" side="bottom" align="start">
        {locales.map((l) => (
          <SelectItem
            key={l}
            value={l}
            className={cn(
              "flex items-center gap-2 px-2 py-1.5 text-sm",
              locale === l && "bg-accent text-accent-foreground",
            )}
          >
            <span className="flex items-center gap-1.5 font-medium">
              {locale === l && <Check className="size-3.5 text-current" aria-hidden="true" />}
              <Globe className="size-3.5" aria-hidden="true" />
              {localeLabels[l]}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
