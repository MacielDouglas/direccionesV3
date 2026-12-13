/**
 * Telemetria leve e tipada para ações do usuário.
 * Não envia para terceiros — apenas loga no console em dev
 * e expõe hook para integração futura (ex: PostHog, Amplitude).
 */

type EventName =
  | "hub.quick_action.opened"
  | "hub.quick_action.selected"
  | "hub.tile.clicked"
  | "hub.command_palette.opened"
  | "hub.command_palette.action_selected";

type EventProperties = {
  action?: string;
  tile?: "direcciones" | "meeting";
  source?: "long_press" | "right_click" | "keyboard";
};

const isDev = process.env.NODE_ENV === "development";

function queueEvent(name: EventName, properties?: EventProperties): void {
  const _payload = {
    name,
    properties: { ...properties, timestamp: Date.now() },
  };

  if (isDev) {
  }

  // Futuro: enviar para endpoint /api/analytics ou integração externa
  // fetch("/api/analytics", { method: "POST", body: JSON.stringify(payload), keepalive: true });
}

export function trackHubQuickActionOpened(source: "long_press" | "right_click") {
  queueEvent("hub.quick_action.opened", { source });
}

export function trackHubQuickActionSelected(action: string) {
  queueEvent("hub.quick_action.selected", { action });
}

export function trackHubTileClicked(tile: "direcciones" | "meeting") {
  queueEvent("hub.tile.clicked", { tile });
}

export function trackCommandPaletteOpened() {
  queueEvent("hub.command_palette.opened");
}

export function trackCommandPaletteActionSelected(action: string) {
  queueEvent("hub.command_palette.action_selected", { action });
}
