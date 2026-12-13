"use client";

import { LanguageSelector } from "@/components/LanguageSelector";
import LogoutButton from "@/components/LogoutButton";
import DarkModeButton from "@/components/ui/DarkModeButton";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Moon, Settings, Sun } from "lucide-react";
import { useState } from "react";

/**
 * Controles de usuário no Hub: tema, idioma e logout.
 * Aparece no final da tela, antes da seção de instalação do PWA.
 */
export function HubUserControls() {
  const { t } = useI18n();
  const [showControls, setShowControls] = useState(false);

  return (
    <div className="entrance-fade-up mt-6">
      <div className="relative">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setShowControls((v) => !v)}
          aria-expanded={showControls}
          aria-label={t.hub.userControls}
          className="press h-11 w-full rounded-xl bg-card border-border"
        >
          <Settings className="size-5" aria-hidden="true" />
          <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-muted-foreground">
            {t.hub.settings}
          </span>
        </Button>

        {showControls && (
          <div
            className="absolute bottom-full left-0 right-0 mb-3 animate-in slide-in-from-bottom-2 fade-in duration-200 ease-out"
            role="menu"
            aria-label={t.hub.userControls}
          >
            <div className="grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-xl bg-muted">
                    <Moon className="size-5 text-muted-foreground dark:hidden" aria-hidden="true" />
                    <Sun
                      className="size-5 text-muted-foreground hidden dark:block"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="font-medium">{t.common.theme}</p>
                    <p className="text-xs text-muted-foreground">{t.common.themeSystem}</p>
                  </div>
                </div>
                <DarkModeButton />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border pt-3">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-xl bg-muted">
                    <Settings className="size-5 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium">{t.login.chooseLanguage}</p>
                    <p className="text-xs text-muted-foreground">{t.common.language}</p>
                  </div>
                </div>
                <LanguageSelector compact />
              </div>

              <div className="border-t border-border pt-3">
                <LogoutButton className="w-full justify-start gap-3" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
