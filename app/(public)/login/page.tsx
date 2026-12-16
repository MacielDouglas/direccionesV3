import type { Metadata } from "next";
import { LoginBackground } from "@/components/LoginBackground";
import { LoginCard } from "@/components/LoginCard";
import { getServerDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerDictionary();
  return { title: t.login.title };
}

// Tela de login com textura topográfica sutil de fundo (curvas de nível)
export default async function LoginPage() {
  const t = await getServerDictionary();

  return (
    <section
      aria-label={t.login.title}
      className="relative flex min-h-dvh w-full flex-col justify-center px-6 pt-[max(2rem,env(safe-area-inset-top,0px))] pb-[max(2rem,env(safe-area-inset-bottom,0px))] sm:px-10 overflow-hidden"
    >
      <LoginBackground />
      <div className="relative mx-auto w-full max-w-md z-10">
        <LoginCard />
      </div>
    </section>
  );
}
