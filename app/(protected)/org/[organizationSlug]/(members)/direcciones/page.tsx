import { getServerDictionary } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerDictionary();
  return { title: t.common.home };
}

interface Props {
  params: Promise<{ organizationSlug: string }>;
}

/**
 * Home do app Direcciones.
 *
 * A raiz da organização (`/org/[organizationSlug]`) continua sendo a home;
 * esta rota existe só para o namespace `/direcciones` não responder 404.
 */
export default async function DireccionesIndexPage({ params }: Props) {
  const { organizationSlug } = await params;
  redirect(`/org/${organizationSlug}`);
}
