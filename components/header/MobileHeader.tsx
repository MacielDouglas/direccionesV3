"use client";

import { useHaptic } from "@/app/hooks/useHaptic";
import SessionTimer from "@/domains/auth/components/SessionTimer";
import type { Role } from "@/domains/member/types/role.types";
import {
  type NavigationItem,
  getNavigationByRole,
  navigationMenu,
} from "@/features/navigation/constants/navigation";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Home, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LanguageSelector } from "../LanguageSelector";
import LogoutButton from "../LogoutButton";
import MenuItem from "../menu/MenuItem";
import DarkModeButton from "../ui/DarkModeButton";
import { Button } from "../ui/button";

interface MenuMobileProps {
  role?: Role | null;
  orgSlug?: string;
  sessionExpiresAt?: string | Date;
}

export default function MobileHeader({ role, orgSlug, sessionExpiresAt }: MenuMobileProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const { t } = useI18n();
  const { vibrate } = useHaptic();

  const navigation = orgSlug && role ? getNavigationByRole(navigationMenu, role) : [];
  const homeItem: NavigationItem = navigation.find((item) => item.id === "home") ?? {
    id: "home",
    name: "home",
    label: "homeLabel",
    href: "/",
    icon: Home,
  };
  const restItems = navigation.filter((item) => item.id !== "home");

  const closeMenu = useCallback(() => {
    const active = document.activeElement as HTMLElement | null;
    const isInsideDrawer = !!active && !!drawerRef.current?.contains(active);
    const isOverlay = !!active && active.tagName === "BUTTON" && active.classList.contains("fixed");
    const shouldRestoreFocus = !!active && (isInsideDrawer || isOverlay);

    setIsMenuOpen(false);

    if (shouldRestoreFocus) {
      const restore = () => {
        try {
          (active as HTMLElement).blur();
        } catch {}
        triggerRef.current?.focus({ preventScroll: true });
      };
      if (typeof queueMicrotask === "function") {
        queueMicrotask(() => requestAnimationFrame(restore));
      } else {
        setTimeout(restore, 0);
      }
    }
  }, []);

  const toggleMenu = useCallback(() => setIsMenuOpen((p) => !p), []);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!drawerRef.current) return;
    const el = drawerRef.current as unknown as HTMLElement & { inert: boolean };
    try {
      el.inert = !isMenuOpen;
    } catch {
      if (isMenuOpen) el.removeAttribute("inert");
      else el.setAttribute("inert", "");
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const root = document.documentElement;
    const body = document.body;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    firstFocusable?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key !== "Tab") return;
      const focusables = drawerRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      root.style.overflow = "";
      body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen, closeMenu]);

  return (
    <>
      <Button
        ref={triggerRef}
        variant="ghost"
        size="icon"
        onClick={() => {
          vibrate("light");
          toggleMenu();
        }}
        aria-label={t.header.menu}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
        className="press h-11 w-11 rounded-xl text-muted-foreground transition-colors hover:text-foreground"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </Button>

      {mounted &&
        createPortal(
          <>
            <button
              type="button"
              aria-label={t.header.closeMenu}
              onClick={closeMenu}
              tabIndex={-1}
              aria-hidden={!isMenuOpen}
              inert={!isMenuOpen}
              className={`
                fixed inset-0 z-50
                bg-black/60 backdrop-blur-sm
                transition-opacity duration-300
                ${isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}
              `}
            />

            <dialog
              ref={drawerRef}
              open
              id="mobile-menu"
              aria-modal="true"
              aria-label={t.header.navigation}
              className={`
                fixed inset-y-0 right-0 left-auto z-60
                m-0 max-w-none
                flex flex-col
                w-[min(100vw,22rem)]
                rounded-l-2xl border-l border-border bg-background p-0 text-foreground
                shadow-2xl
                transition-transform duration-300 ease-[var(--ease-drawer)]
                will-change-transform
                ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
              `}
              style={{
                paddingTop: "max(0.75rem, env(safe-area-inset-top, 0px))",
                paddingBottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))",
                paddingRight: "env(safe-area-inset-right, 0px)",
              }}
            >
              <div className="flex shrink-0 items-center justify-between gap-3 px-5 pb-3 pt-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">{t.header.menu}</p>
                  <h2 className="mt-0.5 truncate font-display text-xl font-semibold tracking-tight">
                    {t.header.navigation}
                  </h2>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={closeMenu}
                  aria-label={t.header.closeMenu}
                  className="press h-11 w-11 shrink-0 rounded-xl text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </Button>
              </div>

              <div className="flex shrink-0 items-center justify-between px-5 pb-3">
                <DarkModeButton />
                {sessionExpiresAt && <SessionTimer expiresAt={sessionExpiresAt} />}
              </div>

              <div className="mx-5 h-px bg-border" aria-hidden="true" />

              <nav
                aria-label={t.header.mainMenu}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-2"
              >
                <ul className="flex flex-col gap-1 px-3">
                  <li>
                    <MenuItem item={homeItem} orgSlug={orgSlug ?? ""} onSelect={closeMenu} />
                  </li>

                  {restItems.length > 0 && (
                    <li aria-hidden="true" className="mx-1 my-1 h-px bg-border" />
                  )}

                  {restItems.map((item) => (
                    <li key={item.id}>
                      <MenuItem item={item} orgSlug={orgSlug ?? ""} onSelect={closeMenu} />
                    </li>
                  ))}
                </ul>
              </nav>

              <div
                className="shrink-0 border-t border-border bg-background px-5 pt-4"
                style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom, 0px))" }}
              >
                <div className="flex flex-col gap-3">
                  <LanguageSelector />
                  <LogoutButton className="press min-h-11" />
                </div>
              </div>
            </dialog>
          </>,
          document.body,
        )}
    </>
  );
}
