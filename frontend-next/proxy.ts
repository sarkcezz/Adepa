import { NextResponse, type NextRequest } from "next/server";

// The public site is offline. Staff and admin keep working, as do the APIs they
// rely on, the Paystack webhook and the cron jobs. To go live again, delete this file.
const OPEN_PAGES = /^\/(admin|staff|login|change-password|forgot-password|reset-password)(\/|$)/;

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Adepa Pork Hub · Under construction</title>
<style>
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;box-sizing:border-box;text-align:center;background:#fef3f7;color:#5c1f2e;font-family:system-ui,sans-serif}
img{width:min(360px,80vw);height:auto}
h1{margin:0;font-size:clamp(28px,6vw,44px)}
p{margin:0;color:#444}
</style>
</head>
<body>
<img src="/images/Adepa_logo.JPEG" alt="Adepa Pork Hub" width="1280" height="1024">
<h1>Under construction</h1>
<p>We&rsquo;ll be back soon.</p>
</body>
</html>`;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    // Refuse new online orders; every other API stays up.
    if (pathname === "/api/orders" && request.method === "POST") {
      return NextResponse.json({ message: "The shop is under construction." }, { status: 503 });
    }
    return NextResponse.next();
  }

  if (OPEN_PAGES.test(pathname)) return NextResponse.next();

  return new NextResponse(PAGE, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Retry-After": "86400",
    },
  });
}

export const config = {
  // Skip build assets and files with an extension (images, sw.js, robots.txt, icons).
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
