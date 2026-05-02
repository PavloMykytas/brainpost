import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { BP_SESSION_COOKIE } from "@/lib/auth/cookies";
import { isPublicPathname } from "@/lib/auth/public-paths";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/_next")) {
    return NextResponse.next();
  }

  if (isPublicPathname(pathname)) {
    return NextResponse.next();
  }

  const needsSession =
    pathname === "/checkout" ||
    pathname === "/success" ||
    pathname === "/app" ||
    pathname.startsWith("/app/") ||
    pathname === "/settings";

  if (needsSession) {
    if (!request.cookies.get(BP_SESSION_COOKIE)?.value) {
      const u = new URL("/signup", request.url);
      if (
        pathname === "/app" ||
        pathname.startsWith("/app/") ||
        pathname === "/settings"
      ) {
        u.searchParams.set("next", pathname);
      }
      return NextResponse.redirect(u);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:ico|png|jpg|jpeg|svg|webp|gif)$).*)",
  ],
};
