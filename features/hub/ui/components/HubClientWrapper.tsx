"use client";

import { CommandPaletteProvider } from "@/features/hub/ui/components/CommandPalette";
import { QuickActionsProvider } from "@/features/hub/ui/components/QuickActionsTrigger";
import type { ReactNode } from "react";

export function HubClientWrapper({ children }: { children: ReactNode }) {
  return (
    <CommandPaletteProvider>
      <QuickActionsProvider>{children}</QuickActionsProvider>
    </CommandPaletteProvider>
  );
}
