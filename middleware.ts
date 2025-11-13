import { NextResponse } from "next/server";

export function middleware(req: any) {
  const role = req.cookies.get("role")?.value;
  const url = req.nextUrl.pathname;

  // Si no tiene rol → redirigir al login
  if (!role && url !== "/login") {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Protección por rol
  if (url.startsWith("/dashboard") && role !== "admin") {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (url.startsWith("/tienda") && role !== "tienda") {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (url.startsWith("/repartidor") && role !== "repartidor") {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/tienda/:path*", "/repartidor/:path*"],
};
