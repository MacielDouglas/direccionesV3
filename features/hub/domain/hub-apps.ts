/**
 * Registro dos aplicativos oferecidos no hub.
 *
 * `href` é o caminho relativo ao início da organização (`/org/[organizationSlug]`):
 * Direcciones fica na raiz da org e Meeting em `/meeting`.
 * `null` significa que o módulo ainda não foi implementado: o tile fica
 * visível, mas não navega e anuncia o estado com rótulo próprio.
 */
export type HubAppId = "direcciones" | "meeting";

export type HubAppDefinition = {
  id: HubAppId;
  href: string | null;
};

export const HUB_APPS = {
  direcciones: { id: "direcciones", href: "/" },
  meeting: { id: "meeting", href: "/meeting" },
} as const satisfies Record<HubAppId, HubAppDefinition>;

/** Inicial da organização para o tile de identidade. */
export function organizationInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase();
}

/** Primeiro nome do usuário, como a saudação pede. */
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

/** Saudação por período do dia — a chave do dicionário recebe `{name}`. */
export function greetingKeyFor(
  hour: number,
): "greetingMorning" | "greetingAfternoon" | "greetingEvening" {
  if (hour < 12) return "greetingMorning";
  if (hour < 18) return "greetingAfternoon";
  return "greetingEvening";
}
