import type { Metadata, Viewport } from "next";
import { Inconsolata, Open_Sans } from "next/font/google";
import "@/app/globals.css";
import { ThemeProvider } from "next-themes";
import { NavigationProvider } from "@/components/NavigationProvider";
import { SchedulerErrorHandler } from "@/components/SchedulerErrorHandler";
import { Toaster } from "@/components/ui/sonner";
import { GlobalMapProvider } from "@/features/map/core/GlobalMapProvider";
import { NetworkStatusProvider } from "@/features/pwa/core/network-status";
import { InstallPrompt } from "@/features/pwa/ui/InstallPrompt";
import { RegisterSW } from "@/features/pwa/ui/RegisterSW";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { getServerDictionary, getServerLocale } from "@/lib/i18n/server";

// Open Sans: humanista tipo Segoe UI (Modern UI/Metro), pesos 300–800 via eixo variável
const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const inconsolata = Inconsolata({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inconsolata",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Direcciones",
    template: "%s | Direcciones",
  },
  description: "Gestión de direcciones y ubicaciones.",

  // PWA / mobile
  applicationName: "Direcciones",
  appleWebApp: {
    capable: true,
    // Telas claras/escuras do tema: barra opaca com texto do sistema.
    statusBarStyle: "default",
    title: "Direcciones",
  },
  formatDetection: {
    telephone: false, // evita que iOS converta números em links de chamada
  },

  // Segurança — não indexar
  robots: {
    index: false,
    follow: false,
  },

  // Ícones
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  metadataBase: undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // maximumScale: 1, // evita zoom involuntário em inputs no iOS
  // userScalable: false, // junto com maximumScale — padrão para app-like
  viewportFit: "cover", // safe area para notch/dynamic island
  // Teclado no Android encolhe o layout viewport: 100dvh e UI fixa reagem a ele
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const t = await getServerDictionary();
  const serverLocale = await getServerLocale();

  return (
    <html lang={serverLocale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Previne flash de conteúdo não estilizado no iOS PWA */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body
        className={`
          ${openSans.variable} ${inconsolata.variable}
          font-sans antialiased
          overflow-x-hidden
          bg-background text-foreground
        `}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider initialLocale={serverLocale}>
            {/* Skip to content — acessibilidade para teclado/screen reader */}
            <a
              href="#main-content"
              className="
              sr-only focus:not-sr-only
              fixed left-2 top-[calc(0.5rem+env(safe-area-inset-top,0px))] 
              rounded-md bg-background px-4 py-2
              text-sm font-medium text-foreground
              shadow-md ring-2 ring-ring
              focus:outline-none
            "
            >
              {t.common.skipLink}
            </a>

            <NetworkStatusProvider>
              <Toaster position="top-center" richColors closeButton />
              <SchedulerErrorHandler />
              <RegisterSW />
              <InstallPrompt />
              <GlobalMapProvider>
                <NavigationProvider>{children}</NavigationProvider>
              </GlobalMapProvider>
            </NetworkStatusProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
