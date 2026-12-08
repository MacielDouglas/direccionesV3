import { LoginCard } from "@/components/LoginCard";
import { getServerDictionary } from "@/lib/i18n/server";
import type { Metadata, Viewport } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerDictionary();
  return { title: t.login.title };
}

// Login é a primeira tela: fundo menta no claro, tinta no escuro.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e2f1ee" },
    { media: "(prefers-color-scheme: dark)", color: "#121214" },
  ],
};

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-background px-5 pt-[max(0.875rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))] text-foreground">
      <LoginCard />
    </div>
  );
}
