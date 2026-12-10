"use client";

import { useI18n } from "@/lib/i18n/I18nProvider";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "../ui/button";

// useSyncExternalStore garante valor correto no server vs client sem useEffect
function useIsMounted() {
  return useSyncExternalStore(
    () => () => {}, // subscribe — sem listeners necessários
    () => true, // getSnapshot client — montado
    () => false, // getServerSnapshot — não montado
  );
}

const triggerClass =
  "relative size-11 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground";

export default function DarkModeButton() {
  const { setTheme, theme } = useTheme();
  const { t } = useI18n();
  const isMounted = useIsMounted();

  if (!isMounted) {
    return (
      <Button variant="ghost" size="icon" aria-hidden disabled className={triggerClass}>
        <Sun className="size-[18px] opacity-0" aria-hidden />
      </Button>
    );
  }

  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? t.common.themeToLight : t.common.themeToDark}
      className={`press ${triggerClass}`}
    >
      <Sun
        className="size-[18px] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"
        aria-hidden="true"
      />
      <Moon
        className="absolute size-[18px] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
        aria-hidden="true"
      />
    </Button>
  );
}
