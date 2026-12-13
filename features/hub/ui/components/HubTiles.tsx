"use client";

import { useHubShortcuts } from "@/features/hub/hooks/use-hub-shortcuts";
import { AppTile } from "@/features/hub/ui/components/AppTile";
import {
  type QuickAction,
  QuickActionsProvider,
  QuickActionsTrigger,
} from "@/features/hub/ui/components/QuickActionsTrigger";
import { ListTodo, MapPin, MapPinCheck, Plus } from "lucide-react";
import { LiaCompass, LiaMeetup } from "react-icons/lia";

type HubDict = {
  hub: {
    descriptionDirecciones: string;
    descriptionMeeting: string;
    open: string;
    soon: string;
    apps: string;
  };
};

type HubTilesProps = {
  t: HubDict;
  organizationSlug: string;
};

function actionToShortcut(
  action: QuickAction,
): Parameters<ReturnType<typeof useHubShortcuts>["recordShortcut"]>[0] {
  const map: Record<string, Exclude<ReturnType<typeof actionToShortcut>, null>> = {
    "/mapa": { type: "mapa", href: "/mapa" },
    "/cards": { type: "cards", href: "/cards" },
    "/levantamento": { type: "levantamento", href: "/levantamento" },
    "/enderecos/novo": { type: "nova-visita", href: "/enderecos/novo" },
  };
  return map[action.href] ?? null;
}

export function HubTiles({ t, organizationSlug }: HubTilesProps) {
  const { recordShortcut } = useHubShortcuts();

  const basePath = `/org/${organizationSlug}`;

  const direccionesActions: QuickAction[] = [
    {
      label: "Mapa",
      href: `${basePath}/direcciones/addresses`,
      icon: <MapPin className="size-5" strokeWidth={2.25} />,
    },
    {
      label: "Meus cards",
      href: `${basePath}/direcciones/my-cards`,
      icon: <ListTodo className="size-5" strokeWidth={2.25} />,
    },
    {
      label: "Levantamento",
      href: `${basePath}/direcciones/surveys`,
      icon: <MapPinCheck className="size-5" strokeWidth={2.25} />,
    },
    {
      label: "Nova visita",
      href: `${basePath}/direcciones/addresses/new`,
      icon: <Plus className="size-5" strokeWidth={2.25} />,
    },
  ];

  const actionsWithTracking = direccionesActions.map((action) => ({
    ...action,
    onSelect: () => {
      const shortcut = actionToShortcut(action);
      if (shortcut) recordShortcut(shortcut);
    },
  }));

  return (
    <QuickActionsProvider>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <QuickActionsTrigger actions={actionsWithTracking as QuickAction[]}>
          <AppTile
            name="Direcciones"
            description={t.hub.descriptionDirecciones}
            icon={<LiaCompass className="size-11" strokeWidth={0.25} />}
            tone="brand"
            delayMs={470}
            href={`${basePath}`}
            actionLabel={t.hub.open}
            statusLabel={t.hub.soon}
          />
        </QuickActionsTrigger>
        <AppTile
          name="Meeting"
          description={t.hub.descriptionMeeting}
          icon={<LiaMeetup className="size-10" strokeWidth={0.25} />}
          tone="meeting"
          delayMs={550}
          href={`${basePath}/meeting`}
          actionLabel={t.hub.open}
          statusLabel={t.hub.soon}
        />
      </div>
    </QuickActionsProvider>
  );
}
