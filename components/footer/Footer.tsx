import { getServerDictionary } from "@/lib/i18n/server";
import type { Organization } from "better-auth/plugins";
import Image from "next/image";
import Link from "next/link";

interface FooterProps {
  organization: Organization | null;
}

const currentYear = new Date().getFullYear();

export default async function Footer({ organization }: FooterProps) {
  const t = await getServerDictionary();

  return (
    <footer
      className="footer-fixed mt-auto w-full"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <Link
              href="/"
              aria-label={`${t.common.appName} — ${t.footer.tagline}`}
              className="press inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg ring-1 ring-border">
                <Image
                  src="/Logo.svg"
                  alt=""
                  width={32}
                  height={32}
                  unoptimized
                  className="size-full"
                />
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-foreground">
                {t.common.appName}
              </span>
            </Link>

            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label={t.footer.terms}>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="press rounded-md py-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {t.common.appName}
                </Link>
              </li>
              {organization?.slug && (
                <li>
                  <Link
                    href={`/org/${organization.slug}/direcciones/user`}
                    className="press rounded-md py-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {t.footer.profile}
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href="/condition"
                  className="press rounded-md py-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {t.footer.terms}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-1 border-t border-border pt-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
