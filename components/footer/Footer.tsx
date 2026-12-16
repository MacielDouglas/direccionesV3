import type { Organization } from "better-auth/plugins";
import { Compass } from "lucide-react";
import Link from "next/link";
import { getServerDictionary } from "@/lib/i18n/server";

interface FooterProps {
  organization: Organization | null;
}

const currentYear = new Date().getFullYear();

export default async function Footer({ organization }: FooterProps) {
  const t = await getServerDictionary();

  return (
    // `.footer-fixed` (globals.css) aplica borda, fundo e a cor de hover dos
    // links — os utilitários `hover:text-brand` seriam mortos (e falsos: 2.9:1).
    <footer
      className="footer-fixed mt-auto w-full"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {/* Mobile: linha compacta. O bloco completo ocupava ~40% da viewport
          entre o conteúdo e a tab bar. Termos fica aqui porque /condition
          não existe no drawer. */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs md:hidden">
        <p className="truncate text-muted-foreground">
          © {currentYear} {t.footer.copyright}
        </p>
        <Link
          href="/condition"
          className="inline-flex min-h-11 shrink-0 items-center text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {t.footer.terms}
        </Link>
      </div>

      {/* md+: rodapé completo (marca, navegação, copyright) */}
      <div className="relative mx-auto hidden max-w-7xl px-4 py-10 sm:px-6 md:block lg:px-8 lg:py-12 md:pb-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          {/* Brand */}
          <div className="text-center lg:text-left">
            <Link
              href="/"
              aria-label={`${t.common.appName} — ${t.footer.tagline}`}
              className="inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Compass className="size-5 text-brand" aria-hidden="true" />
              <span className="text-lg font-medium uppercase">{t.common.appName}</span>
            </Link>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground lg:mx-0">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label={t.footer.terms}>
            <ul className="flex flex-col items-center gap-4 text-sm sm:flex-row sm:gap-6 lg:justify-end">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {t.common.appName}
                </Link>
              </li>
              {organization?.slug && (
                <li>
                  <Link
                    href={`/org/${organization.slug}/user`}
                    className="text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {t.footer.profile}
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href="/condition"
                  className="text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {t.footer.terms}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-border pt-5">
          <p className="text-center text-xs text-muted-foreground lg:text-right">
            © {currentYear} {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
