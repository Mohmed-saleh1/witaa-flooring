import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/auth";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookie);
  return NextResponse.redirect(new URL("/admin/login", request.url));
}
