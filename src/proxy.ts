import { NextResponse, NextRequest } from 'next/server'

export function proxy(req: NextRequest) {
  const isConnected = req.cookies.get("isConnected")?.value === "true";
  const url = req.nextUrl.clone();
  const pathname = url.pathname;

  // biarkan asset dan file internal Next tetap lanjut
  if (pathname.startsWith("/_next") || pathname.startsWith("/images")) {
    return NextResponse.next();
  }

  // 1. Jika BELUM connected → wajib ke /auth
  if (!isConnected && pathname !== "/auth") {
    url.pathname = "/auth";
    return NextResponse.redirect(url);
  }

  // 2. Jika SUDAH connected → jangan biarkan buka /auth
  if (isConnected && pathname === "/auth") {
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  // 3. Selain itu, lanjutkan
  return NextResponse.next();

}

export const config = {
  matcher: ["/((?!_next|api|static|favicon.ico).*)"],
}