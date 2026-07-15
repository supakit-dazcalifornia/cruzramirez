import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { decryptSession, SESSION_COOKIE } from "@/lib/auth/session";

const authRoutes = ["/login", "/register"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const session = await decryptSession(request.cookies.get(SESSION_COOKIE)?.value);
  const isAuthRoute = authRoutes.includes(pathname);

  if (!session && !isAuthRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (session && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
