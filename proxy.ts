import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { features } from "@/content/site";

const sessionCookie = "witaa_admin";

async function hasValidSession(token?: string) {
  const secret = process.env.AUTH_SECRET;
  if (!token || !secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/solutions" || pathname.startsWith("/solutions/")) {
    // Temporarily hidden: send visitors to the catalog (307, not cached as permanent).
    if (!features.solutions) return NextResponse.redirect(new URL("/products", request.url));
    return NextResponse.next();
  }

  if (!pathname.startsWith("/admin")) return NextResponse.next();

  const token = request.cookies.get(sessionCookie)?.value;
  const valid = await hasValidSession(token);

  if (pathname.startsWith("/admin/login") || pathname.startsWith("/admin/logout")) {
    if (pathname.startsWith("/admin/login") && valid) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (valid) return NextResponse.next();

  const response = NextResponse.redirect(new URL("/admin/login", request.url));
  response.cookies.delete(sessionCookie);
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/solutions", "/solutions/:path*"],
};
