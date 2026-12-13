"use client";

import { Portal } from "@/components/ui/Portal";
import { trackHubQuickActionOpened, trackHubQuickActionSelected } from "@/lib/analytics";
import { X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import {
  type ReactNode as ReactNodeType,
  createContext,
  useContext,
  useRef as useRefHook,
  useState,
} from "react";

export type QuickAction = {
  label: string;
  href: string;
  icon: ReactNodeType;
  onSelect?: () => void;
};

type QuickActionsContextType = {
  open: (
    actions: QuickAction[],
    anchorEl: HTMLElement,
    source?: "long_press" | "right_click",
  ) => void;
  close: () => void;
  isOpen: boolean;
  actions: QuickAction[];
  anchorEl: HTMLElement | null;
};

const QuickActionsContext = createContext<QuickActionsContextType | null>(null);

export function QuickActionsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{
    isOpen: boolean;
    actions: QuickAction[];
    anchorEl: HTMLElement | null;
  }>({
    isOpen: false,
    actions: [],
    anchorEl: null,
  });

  const open = (
    actions: QuickAction[],
    anchorEl: HTMLElement,
    source: "long_press" | "right_click" = "long_press",
  ) => {
    setState({ isOpen: true, actions, anchorEl });
    trackHubQuickActionOpened(source);
  };

  const close = () => setState((s) => ({ ...s, isOpen: false }));

  return (
    <QuickActionsContext.Provider value={{ ...state, open, close }}>
      {children}
      {state.isOpen && state.anchorEl && (
        <Portal>
          <QuickActionsMenuRoot actions={state.actions} onClose={close} anchorEl={state.anchorEl} />
        </Portal>
      )}
    </QuickActionsContext.Provider>
  );
}

export function useQuickActions() {
  const ctx = useContext(QuickActionsContext);
  if (!ctx) throw new Error("useQuickActions must be used within QuickActionsProvider");
  return ctx;
}

function QuickActionsMenuRoot({
  actions,
  onClose,
  anchorEl,
}: {
  actions: QuickAction[];
  onClose: () => void;
  anchorEl: HTMLElement;
}) {
  const menuRef = useRefHook<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  useEffect(() => {
    const rect = anchorEl.getBoundingClientRect();
    const menu = menuRef.current;
    if (!menu) return;

    const menuRect = menu.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let left = rect.left;
    let top = rect.bottom + 8;

    if (left + menuRect.width > viewportWidth - 16) {
      left = viewportWidth - menuRect.width - 16;
    }
    if (top + menuRect.height > viewportHeight - 16) {
      top = rect.top - menuRect.height - 8;
    }

    menu.style.left = `${Math.max(16, left)}px`;
    menu.style.top = `${Math.max(16, top)}px`;
  }, [anchorEl]);

  const handleActionClick = (action: QuickAction) => {
    trackHubQuickActionSelected(action.label);
    action.onSelect?.();
    onClose();
  };

  return (
    <div
      ref={menuRef}
      className="fixed z-50 sheet-rise rounded-2xl border border-border bg-card shadow-2xl p-2 min-w-[160px] max-w-[280px]"
      style={{ pointerEvents: "auto" }}
      role="menu"
      aria-orientation="vertical"
    >
      {actions.map((action, _index) => (
        <a
          key={action.href}
          href={action.href}
          className="press flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-foreground hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          role="menuitem"
          tabIndex={0}
          onClick={() => handleActionClick(action)}
        >
          <span className="size-5 shrink-0" aria-hidden="true">
            {action.icon}
          </span>
          {action.label}
        </a>
      ))}
      <button
        type="button"
        onClick={onClose}
        className="press flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/40"
        aria-label="Fechar menu rápido"
      >
        <X className="size-4 shrink-0" aria-hidden="true" />
        Fechar
      </button>
    </div>
  );
}

export function QuickActionsTrigger({
  children,
  actions,
}: {
  children: ReactNode;
  actions: QuickAction[];
}) {
  const { open } = useQuickActions();
  const childRef = useRef<HTMLElement>(null);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleStart = (e: React.PointerEvent | React.TouchEvent | React.MouseEvent) => {
    if ("button" in e && e.button !== 0) return;

    longPressTimer.current = setTimeout(() => {
      if (childRef.current) {
        open(actions, childRef.current, "long_press");
        navigator.vibrate?.(10);
      }
    }, 400);
  };

  const handleEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    if (childRef.current) {
      open(actions, childRef.current, "right_click");
    }
  };

  return (
    <span
      ref={childRef}
      onPointerDown={handleStart}
      onPointerUp={handleEnd}
      onPointerLeave={handleEnd}
      onPointerCancel={handleEnd}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
      onTouchCancel={handleEnd}
      onContextMenu={handleContextMenu}
    >
      {children}
    </span>
  );
}
