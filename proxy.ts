import { randomUUID } from "node:crypto";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

function buildCsp(nonce: string): string {
  const scriptSrc =
    process.env.NODE_ENV === "development"
      ? // Dev (Turbopack) precisa de eval/inline para HMR
        `script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:`
      : `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' 'sha256-PSZ6LEi4FRKsjCY6ZkwmiL4MORibuHbEMtshycohIL8=' 'sha256-7mu4H06fwDCjmnxxr/xNHyuQC6pLTHr4M2E4jXw5WZs=' 'sha256-kyaKBybsHvqmdq5RcfhCZ+crfD0hW2GQeUy0Bp1fWNg=' 'sha256-OBTN3RiyCV4Bq7dFqZ5a2pAXjnCcCYeTJMO2I/LYKeo=' 'sha256-iqyI5xxFR/3Ykg8kcs4n5RQLy+jLGzCZpLEe/wjLo2Y=' 'sha256-9s7bLEsaU+xW7ozPLwAs3E5xLVtGonmu/Xs4Tp+NgBA=' 'sha256-m8r77U0TzcbAtkTRLlWYLlMMx5jATqADmfGejuQZ1XQ=' 'sha256-SVJoSCLCi0eiuW2/NCAelCg7hlBWLr+OIAdbZGoTPdg=' 'sha256-AkgPA31aKH2+feLvRHZQj9mPd+k1dKDZOz/QbYPvXNw=' 'sha256-8sGYa5Bt2cKoXTLJwEaztN1OTHmwZ30yjXN12ZebDso=' 'sha256-4cpxVL0rC+Wdz2jl1aoZfRs6KcFKKc+bjMBd+7ZFUdk=' 'sha256-ztWiefS1Hh1aVe0kig7lRM+QcQBkYf4LqALkdbRSSt8=' 'sha256-unR2cHWciLmKSGqb5Gw1/9d8OexYgwCmGsF2KNreqfY=' 'sha256-LEEwOgzij+Cmw+MIoavC1lAIvMEQcFr6XmYAT4OEbqw=' 'sha256-fOc2zpSAUMIog2IeVwKwCFo8GHW2+DAqH8Mle+kD648=' 'sha256-crZ3eH1HsY1yX3jxpFI7/5bj9JlHqY4yE8Xn1Lg5KP8=' 'sha256-KEMK7IhB2yIkoHwmeeMOoS4BvSbD3abOSYMLQCQ2Hmk=' 'sha256-jxpmuzEyvVmGf1uu3rLnVb++ac4Q0kh49VFIlwUf6Q0=' 'sha256-yEGjjCAaDLm0W0CLTezF1IinFTFxGg6gy9iOoFUrXzk=' 'sha256-i0MbQejmEY7L5MnfE1UxjmDv3zTBINKO+iCXzZUGGLQ=' 'sha256-fk0hq8vVCEr/mxFfq2UBOsX/0g+NyYZ3M0/b0lAh0gs=' 'sha256-rd2dfSu0lkGrvoJEGzJ80HgJ2PPfCojJb+ljDaPPkcc=' 'sha256-wSti6XmDxd+rz8SfleFjXRz/TrUny8v7wy860s0B4lg=' 'sha256-3T4VZgfQbOWw6oXm3h5Tbi/pBDi3ZeCihZHptnUGRwg=' 'sha256-jdR8PGBgwUBFhniHyzRreriAvngfKbMBhwO5+Bp1S3g=' 'sha256-MWtK24wED4OuroV51GqUbhE4X15JrHCtOE7CNMrky5M=' 'sha256-rlX1lQ9E/vOEm290QGFNtLzLY8kv7jF5ltH2goeOmuk=' 'sha256-sCLPpXOKsyfyN1Bg72gpNJ6uu5IW7szmcg2Hzwqhj84=' 'sha256-O6u2PzSRy6n4BxOgxoTU+oo63fou+j095Vyp6tFlUnE=' 'sha256-4F6dWY3thUziYk2deh6V8SFWBGoUKYIp/wd70oQj5z0=' 'sha256-Jfu+mzSigncDQoa1ZjS3pMyZXcrooS7m1ZRvcXaagcg=' 'sha256-xJm9GAdk26ZBHNYJVQCeoxHxJvpBQY6pB00DAMSpDyI=' 'sha256-R0q7L5M/0UTZJkdfIqFotUYKhh4QqyIolewh2et8/gs=' 'sha256-bIjbzR0NbEdOsGSRdQKGiLuJUPZ5iw5gjnzci4FpqvM=' 'sha256-4EEC78Z38+a4q5FdECotVi1pp7deSZHlNj3J8XDhGsU=' 'sha256-ot4uWMULOgQERJVeW+1RS4LiQazeh9VYa+IzbwCX43U='`;
  return [
    "default-src 'self'",
    "img-src 'self' data: blob: https://pub-20ea17ad5d694dbc94202efa1ea340ff.r2.dev https://api.mapbox.com https://events.mapbox.com https://upload.wikimedia.org https://lh3.googleusercontent.com",
    "connect-src 'self' https://api.mapbox.com https://events.mapbox.com https://pub-20ea17ad5d694dbc94202efa1ea340ff.r2.dev https://*.r2.cloudflarestorage.com",
    "font-src 'self' data: https://fonts.gstatic.com https://api.mapbox.com",
    // Tailwind/Next injetam <style> inline — manter unsafe-inline só para style
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    scriptSrc,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

export function proxy(req: NextRequest): NextResponse {
  const nonce = Buffer.from(randomUUID()).toString("base64");

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-nonce", nonce);

  const hasSession =
    req.cookies.has("better-auth.session_token") ||
    req.cookies.has("__Secure-better-auth.session_token");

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

  res.headers.set("Content-Security-Policy", buildCsp(nonce));
  return res;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|manifest\\.webmanifest|sw\\.js|workbox-.*|worker-.*|icons/.*|login|demo|register|api/auth|api/health|~offline|offline|[^/]*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)).*)",
  ],
};
