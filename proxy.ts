import { randomUUID } from "node:crypto";
import { getSessionCookie } from "better-auth/cookies";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

function buildCsp(nonce: string): string {
  const isDev = process.env.NODE_ENV === "development";
  const scriptSrc = isDev
    ? // Dev (Turbopack) precisa de eval/inline para HMR
      `script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:`
    : `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`;

  // Em dev o HMR do Turbopack usa WebSocket no mesmo host (ws://localhost:3000).
  // 'self' não cobre o esquema ws://, então liberamos ws:/wss: apenas em dev.
  const connectSrc = isDev
    ? "connect-src 'self' ws: wss: https://api.mapbox.com https://events.mapbox.com https://pub-20ea17ad5d694dbc94202efa1ea340ff.r2.dev https://*.r2.cloudflarestorage.com"
    : "connect-src 'self' https://api.mapbox.com https://events.mapbox.com https://pub-20ea17ad5d694dbc94202efa1ea340ff.r2.dev https://*.r2.cloudflarestorage.com";

  const directives = [
    "default-src 'self'",
    "img-src 'self' data: blob: https://pub-20ea17ad5d694dbc94202efa1ea340ff.r2.dev https://api.mapbox.com https://events.mapbox.com https://upload.wikimedia.org https://lh3.googleusercontent.com",
    connectSrc,
    // Mapbox também carrega glifos/fontes de api.mapbox.com
    "font-src 'self' data: https://fonts.gstatic.com https://api.mapbox.com https://*.mapbox.com",
    // Tailwind/Next injetam <style> inline — manter unsafe-inline só para style
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    scriptSrc,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ];

  // Em dev o servidor é HTTP; forçar upgrade quebra recursos e o HMR local.
  if (!isDev) directives.push("upgrade-insecure-requests");

  return directives.join("; ");
}

export function proxy(req: NextRequest): NextResponse {
  const nonce = Buffer.from(randomUUID()).toString("base64");
  const csp = buildCsp(nonce);

  const requestHeaders = new Headers(req.headers);
  // O Next.js extrai o nonce do header Content-Security-Policy DA REQUISIÇÃO
  // para aplicá-lo automaticamente aos scripts que injeta no HTML. Sem ele,
  // o CSP de produção (strict-dynamic) bloqueia todo o JS da página.
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const hasSession = Boolean(getSessionCookie(req));

  let res: NextResponse;
  if (!hasSession) {
    if (req.nextUrl.pathname.startsWith("/demo") || req.nextUrl.pathname === "/login") {
      res = NextResponse.next({ request: { headers: requestHeaders } });
    } else {
      // Preserva o destino para voltar após o login (validado no LoginButton)
      const next = encodeURIComponent(`${req.nextUrl.pathname}${req.nextUrl.search}`);
      res = NextResponse.redirect(new URL(`/login?next=${next}`, req.url));
    }
  } else {
    res = NextResponse.next({ request: { headers: requestHeaders } });
  }

  res.headers.set("Content-Security-Policy", csp);
  return res;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|manifest\\.webmanifest|sw\\.js|workbox-.*|worker-.*|icons/.*|login|demo|register|api/auth|api/health|~offline|offline|[^/]*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)).*)",
  ],
};
