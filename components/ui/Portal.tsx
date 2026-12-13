"use client";

import { createPortal } from "react-dom";

/**
 * Portal para renderizar filhos fora da hierarquia DOM atual.
 * Usado para menus, tooltips, modais que precisam escapar do overflow/clipping.
 */
export function Portal({ children }: { children: React.ReactNode }) {
  const container = document.getElementById("portal-root") ?? document.body;
  return createPortal(children, container);
}
