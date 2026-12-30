"use client";

import { useI18n } from "@/lib/i18n/I18nProvider";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";

const MapboxProviderDynamic = dynamic(
  () => import("./MapboxProvider").then((m) => m.MapboxProvider),
  { ssr: false },
);

interface Props {
  children: React.ReactNode;
  className?: string;
  center?: { latitude: number; longitude: number };
  zoom?: number;
}

export function LazyMapboxProvider({ children, className, center, zoom = 14 }: Props) {
  const { t } = useI18n();
  const [active, setActive] = useState(false);

  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  const staticUrl =
    center && token
      ? `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/${center.longitude},${center.latitude},${zoom}/600x400?access_token=${token}`
      : null;

  if (!active && staticUrl) {
    return (
      <button
        type="button"
        onClick={() => setActive(true)}
        className={`relative w-full ${className}`}
        aria-label={t.common.activateMap}
      >
        {/* imagem estática */}
        <div className="relative h-full w-full">
          <Image
            src={staticUrl}
            alt={t.common.mapPreviewAlt}
            width={600}
            height={400}
            priority // ✅ mais importante que loading="eager"
            className="h-full w-full object-cover"
          />
        </div>

        {/* overlay UX */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold shadow">
            {t.common.tapToInteract}
          </span>
        </div>
      </button>
    );
  }

  if (!token) {
    return (
      <div className={`h-full w-full ${className}`} role="alert">
        <p className="p-4 text-center text-sm text-muted-foreground">{t.common.mapUnavailable}</p>
      </div>
    );
  }

  return (
    <div className={`h-full w-full ${className}`}>
      <MapboxProviderDynamic token={token}>{children}</MapboxProviderDynamic>
    </div>
  );
}
